// Generated from ./src/hive/HiveParser.g4 by ANTLR 4.13.1

import { AbstractParseTreeVisitor } from "antlr4ng";


	import { HiveParserBase } from './hive-parser-base';


import { ProgramContext } from "./HiveParser.js";
import { StatementContext } from "./HiveParser.js";
import { ExplainStatementContext } from "./HiveParser.js";
import { ExplainOptionContext } from "./HiveParser.js";
import { VectorizationOnlyContext } from "./HiveParser.js";
import { VectorizatonDetailContext } from "./HiveParser.js";
import { ExecStatementContext } from "./HiveParser.js";
import { LoadStatementContext } from "./HiveParser.js";
import { ReplicationClauseContext } from "./HiveParser.js";
import { ExportStatementContext } from "./HiveParser.js";
import { ImportStatementContext } from "./HiveParser.js";
import { ReplDumpStatementContext } from "./HiveParser.js";
import { ReplDbPolicyContext } from "./HiveParser.js";
import { ReplLoadStatementContext } from "./HiveParser.js";
import { ReplConfigsContext } from "./HiveParser.js";
import { ReplConfigsListContext } from "./HiveParser.js";
import { ReplTableLevelPolicyContext } from "./HiveParser.js";
import { ReplStatusStatementContext } from "./HiveParser.js";
import { DdlStatementContext } from "./HiveParser.js";
import { IfExistsContext } from "./HiveParser.js";
import { RestrictOrCascadeContext } from "./HiveParser.js";
import { IfNotExistsContext } from "./HiveParser.js";
import { ForceContext } from "./HiveParser.js";
import { RewriteEnabledContext } from "./HiveParser.js";
import { RewriteDisabledContext } from "./HiveParser.js";
import { StoredAsDirsContext } from "./HiveParser.js";
import { OrReplaceContext } from "./HiveParser.js";
import { CreateDatabaseStatementContext } from "./HiveParser.js";
import { DbLocationContext } from "./HiveParser.js";
import { DbManagedLocationContext } from "./HiveParser.js";
import { DbPropertiesContext } from "./HiveParser.js";
import { DbPropertiesListContext } from "./HiveParser.js";
import { DbConnectorNameContext } from "./HiveParser.js";
import { SwitchDatabaseStatementContext } from "./HiveParser.js";
import { DropDatabaseStatementContext } from "./HiveParser.js";
import { DatabaseCommentContext } from "./HiveParser.js";
import { TruncateTableStatementContext } from "./HiveParser.js";
import { DropTableStatementContext } from "./HiveParser.js";
import { InputFileFormatContext } from "./HiveParser.js";
import { TabTypeExprContext } from "./HiveParser.js";
import { PartTypeExprContext } from "./HiveParser.js";
import { TabPartColTypeExprContext } from "./HiveParser.js";
import { DescStatementContext } from "./HiveParser.js";
import { AnalyzeStatementContext } from "./HiveParser.js";
import { From_inContext } from "./HiveParser.js";
import { Db_schemaContext } from "./HiveParser.js";
import { ShowStatementContext } from "./HiveParser.js";
import { ShowTablesFilterExprContext } from "./HiveParser.js";
import { LockStatementContext } from "./HiveParser.js";
import { LockDatabaseContext } from "./HiveParser.js";
import { LockModeContext } from "./HiveParser.js";
import { UnlockStatementContext } from "./HiveParser.js";
import { UnlockDatabaseContext } from "./HiveParser.js";
import { CreateRoleStatementContext } from "./HiveParser.js";
import { DropRoleStatementContext } from "./HiveParser.js";
import { GrantPrivilegesContext } from "./HiveParser.js";
import { RevokePrivilegesContext } from "./HiveParser.js";
import { GrantRoleContext } from "./HiveParser.js";
import { RevokeRoleContext } from "./HiveParser.js";
import { ShowRoleGrantsContext } from "./HiveParser.js";
import { ShowRolesContext } from "./HiveParser.js";
import { ShowCurrentRoleContext } from "./HiveParser.js";
import { SetRoleContext } from "./HiveParser.js";
import { ShowGrantsContext } from "./HiveParser.js";
import { ShowRolePrincipalsContext } from "./HiveParser.js";
import { PrivilegeIncludeColObjectContext } from "./HiveParser.js";
import { PrivilegeObjectContext } from "./HiveParser.js";
import { PrivObjectContext } from "./HiveParser.js";
import { PrivObjectColsContext } from "./HiveParser.js";
import { PrivilegeListContext } from "./HiveParser.js";
import { PrivlegeDefContext } from "./HiveParser.js";
import { PrivilegeTypeContext } from "./HiveParser.js";
import { PrincipalSpecificationContext } from "./HiveParser.js";
import { PrincipalNameContext } from "./HiveParser.js";
import { WithGrantOptionContext } from "./HiveParser.js";
import { GrantOptionForContext } from "./HiveParser.js";
import { AdminOptionForContext } from "./HiveParser.js";
import { WithAdminOptionContext } from "./HiveParser.js";
import { MetastoreCheckContext } from "./HiveParser.js";
import { ResourceListContext } from "./HiveParser.js";
import { ResourceContext } from "./HiveParser.js";
import { ResourceTypeContext } from "./HiveParser.js";
import { CreateFunctionStatementContext } from "./HiveParser.js";
import { DropFunctionStatementContext } from "./HiveParser.js";
import { ReloadFunctionsStatementContext } from "./HiveParser.js";
import { CreateMacroStatementContext } from "./HiveParser.js";
import { DropMacroStatementContext } from "./HiveParser.js";
import { CreateViewStatementContext } from "./HiveParser.js";
import { ViewPartitionContext } from "./HiveParser.js";
import { ViewOrganizationContext } from "./HiveParser.js";
import { ViewClusterSpecContext } from "./HiveParser.js";
import { ViewComplexSpecContext } from "./HiveParser.js";
import { ViewDistSpecContext } from "./HiveParser.js";
import { ViewSortSpecContext } from "./HiveParser.js";
import { DropViewStatementContext } from "./HiveParser.js";
import { CreateMaterializedViewStatementContext } from "./HiveParser.js";
import { DropMaterializedViewStatementContext } from "./HiveParser.js";
import { CreateScheduledQueryStatementContext } from "./HiveParser.js";
import { DropScheduledQueryStatementContext } from "./HiveParser.js";
import { AlterScheduledQueryStatementContext } from "./HiveParser.js";
import { AlterScheduledQueryChangeContext } from "./HiveParser.js";
import { ScheduleSpecContext } from "./HiveParser.js";
import { ExecutedAsSpecContext } from "./HiveParser.js";
import { DefinedAsSpecContext } from "./HiveParser.js";
import { ShowFunctionIdentifierContext } from "./HiveParser.js";
import { ShowStmtIdentifierContext } from "./HiveParser.js";
import { TableCommentContext } from "./HiveParser.js";
import { CreateTablePartitionSpecContext } from "./HiveParser.js";
import { CreateTablePartitionColumnTypeSpecContext } from "./HiveParser.js";
import { CreateTablePartitionColumnSpecContext } from "./HiveParser.js";
import { PartitionTransformSpecContext } from "./HiveParser.js";
import { ColumnNameTransformConstraintContext } from "./HiveParser.js";
import { PartitionTransformTypeContext } from "./HiveParser.js";
import { TableBucketsContext } from "./HiveParser.js";
import { TableImplBucketsContext } from "./HiveParser.js";
import { TableSkewedContext } from "./HiveParser.js";
import { RowFormatContext } from "./HiveParser.js";
import { RecordReaderContext } from "./HiveParser.js";
import { RecordWriterContext } from "./HiveParser.js";
import { RowFormatSerdeContext } from "./HiveParser.js";
import { RowFormatDelimitedContext } from "./HiveParser.js";
import { TableRowFormatContext } from "./HiveParser.js";
import { TablePropertiesPrefixedContext } from "./HiveParser.js";
import { TablePropertiesContext } from "./HiveParser.js";
import { TablePropertiesListContext } from "./HiveParser.js";
import { KeyValuePropertyContext } from "./HiveParser.js";
import { KeyPropertyContext } from "./HiveParser.js";
import { TableRowFormatFieldIdentifierContext } from "./HiveParser.js";
import { TableRowFormatCollItemsIdentifierContext } from "./HiveParser.js";
import { TableRowFormatMapKeysIdentifierContext } from "./HiveParser.js";
import { TableRowFormatLinesIdentifierContext } from "./HiveParser.js";
import { TableRowNullFormatContext } from "./HiveParser.js";
import { TableFileFormatContext } from "./HiveParser.js";
import { TableLocationContext } from "./HiveParser.js";
import { ColumnNameTypeListContext } from "./HiveParser.js";
import { ColumnNameTypeOrConstraintListContext } from "./HiveParser.js";
import { ColumnNameColonTypeListContext } from "./HiveParser.js";
import { ColumnNameListContext } from "./HiveParser.js";
import { ColumnNameContext } from "./HiveParser.js";
import { DateVariableContext } from "./HiveParser.js";
import { ExtColumnNameContext } from "./HiveParser.js";
import { ColumnNameOrderListContext } from "./HiveParser.js";
import { ColumnParenthesesListContext } from "./HiveParser.js";
import { EnableValidateSpecificationContext } from "./HiveParser.js";
import { EnableSpecificationContext } from "./HiveParser.js";
import { ValidateSpecificationContext } from "./HiveParser.js";
import { EnforcedSpecificationContext } from "./HiveParser.js";
import { RelySpecificationContext } from "./HiveParser.js";
import { CreateConstraintContext } from "./HiveParser.js";
import { AlterConstraintWithNameContext } from "./HiveParser.js";
import { TableLevelConstraintContext } from "./HiveParser.js";
import { PkUkConstraintContext } from "./HiveParser.js";
import { CheckConstraintContext } from "./HiveParser.js";
import { CreateForeignKeyContext } from "./HiveParser.js";
import { AlterForeignKeyWithNameContext } from "./HiveParser.js";
import { SkewedValueElementContext } from "./HiveParser.js";
import { SkewedColumnValuePairListContext } from "./HiveParser.js";
import { SkewedColumnValuePairContext } from "./HiveParser.js";
import { SkewedColumnValuesContext } from "./HiveParser.js";
import { SkewedColumnValueContext } from "./HiveParser.js";
import { SkewedValueLocationElementContext } from "./HiveParser.js";
import { OrderSpecificationContext } from "./HiveParser.js";
import { NullOrderingContext } from "./HiveParser.js";
import { ColumnNameOrderContext } from "./HiveParser.js";
import { ColumnNameCommentListContext } from "./HiveParser.js";
import { ColumnNameCommentContext } from "./HiveParser.js";
import { OrderSpecificationRewriteContext } from "./HiveParser.js";
import { ColumnRefOrderContext } from "./HiveParser.js";
import { ColumnNameTypeContext } from "./HiveParser.js";
import { ColumnNameTypeOrConstraintContext } from "./HiveParser.js";
import { TableConstraintContext } from "./HiveParser.js";
import { ColumnNameTypeConstraintContext } from "./HiveParser.js";
import { ColumnConstraintContext } from "./HiveParser.js";
import { ForeignKeyConstraintContext } from "./HiveParser.js";
import { ColConstraintContext } from "./HiveParser.js";
import { AlterColumnConstraintContext } from "./HiveParser.js";
import { AlterForeignKeyConstraintContext } from "./HiveParser.js";
import { AlterColConstraintContext } from "./HiveParser.js";
import { ColumnConstraintTypeContext } from "./HiveParser.js";
import { DefaultValContext } from "./HiveParser.js";
import { TableConstraintTypeContext } from "./HiveParser.js";
import { ConstraintOptsCreateContext } from "./HiveParser.js";
import { ConstraintOptsAlterContext } from "./HiveParser.js";
import { ColumnNameColonTypeContext } from "./HiveParser.js";
import { ColTypeContext } from "./HiveParser.js";
import { ColTypeListContext } from "./HiveParser.js";
import { TypeContext } from "./HiveParser.js";
import { PrimitiveTypeContext } from "./HiveParser.js";
import { ListTypeContext } from "./HiveParser.js";
import { StructTypeContext } from "./HiveParser.js";
import { MapTypeContext } from "./HiveParser.js";
import { UnionTypeContext } from "./HiveParser.js";
import { SetOperatorContext } from "./HiveParser.js";
import { QueryStatementExpressionContext } from "./HiveParser.js";
import { QueryStatementExpressionBodyContext } from "./HiveParser.js";
import { WithClauseContext } from "./HiveParser.js";
import { CteStatementContext } from "./HiveParser.js";
import { FromStatementContext } from "./HiveParser.js";
import { SingleFromStatementContext } from "./HiveParser.js";
import { RegularBodyContext } from "./HiveParser.js";
import { AtomSelectStatementContext } from "./HiveParser.js";
import { SelectStatementContext } from "./HiveParser.js";
import { SetOpSelectStatementContext } from "./HiveParser.js";
import { SelectStatementWithCTEContext } from "./HiveParser.js";
import { BodyContext } from "./HiveParser.js";
import { InsertClauseContext } from "./HiveParser.js";
import { DestinationContext } from "./HiveParser.js";
import { LimitClauseContext } from "./HiveParser.js";
import { DeleteStatementContext } from "./HiveParser.js";
import { ColumnAssignmentClauseContext } from "./HiveParser.js";
import { PrecedencePlusExpressionOrDefaultContext } from "./HiveParser.js";
import { SetColumnsClauseContext } from "./HiveParser.js";
import { UpdateStatementContext } from "./HiveParser.js";
import { SqlTransactionStatementContext } from "./HiveParser.js";
import { StartTransactionStatementContext } from "./HiveParser.js";
import { TransactionModeContext } from "./HiveParser.js";
import { TransactionAccessModeContext } from "./HiveParser.js";
import { IsolationLevelContext } from "./HiveParser.js";
import { LevelOfIsolationContext } from "./HiveParser.js";
import { CommitStatementContext } from "./HiveParser.js";
import { RollbackStatementContext } from "./HiveParser.js";
import { SetAutoCommitStatementContext } from "./HiveParser.js";
import { AbortTransactionStatementContext } from "./HiveParser.js";
import { AbortCompactionStatementContext } from "./HiveParser.js";
import { MergeStatementContext } from "./HiveParser.js";
import { WhenClausesContext } from "./HiveParser.js";
import { WhenNotMatchedClauseContext } from "./HiveParser.js";
import { WhenMatchedAndClauseContext } from "./HiveParser.js";
import { WhenMatchedThenClauseContext } from "./HiveParser.js";
import { UpdateOrDeleteContext } from "./HiveParser.js";
import { KillQueryStatementContext } from "./HiveParser.js";
import { CompactionIdContext } from "./HiveParser.js";
import { CompactionPoolContext } from "./HiveParser.js";
import { CompactionTypeContext } from "./HiveParser.js";
import { CompactionStatusContext } from "./HiveParser.js";
import { AlterStatementContext } from "./HiveParser.js";
import { AlterTableStatementSuffixContext } from "./HiveParser.js";
import { AlterTblPartitionStatementSuffixContext } from "./HiveParser.js";
import { AlterStatementPartitionKeyTypeContext } from "./HiveParser.js";
import { AlterViewStatementSuffixContext } from "./HiveParser.js";
import { AlterMaterializedViewStatementSuffixContext } from "./HiveParser.js";
import { AlterMaterializedViewSuffixRewriteContext } from "./HiveParser.js";
import { AlterMaterializedViewSuffixRebuildContext } from "./HiveParser.js";
import { AlterDatabaseStatementSuffixContext } from "./HiveParser.js";
import { AlterDatabaseSuffixPropertiesContext } from "./HiveParser.js";
import { AlterDatabaseSuffixSetOwnerContext } from "./HiveParser.js";
import { AlterDatabaseSuffixSetLocationContext } from "./HiveParser.js";
import { AlterDatabaseSuffixSetManagedLocationContext } from "./HiveParser.js";
import { AlterStatementSuffixRenameContext } from "./HiveParser.js";
import { AlterStatementSuffixAddColContext } from "./HiveParser.js";
import { AlterStatementSuffixAddConstraintContext } from "./HiveParser.js";
import { AlterStatementSuffixUpdateColumnsContext } from "./HiveParser.js";
import { AlterStatementSuffixDropConstraintContext } from "./HiveParser.js";
import { AlterStatementSuffixRenameColContext } from "./HiveParser.js";
import { AlterStatementSuffixUpdateStatsColContext } from "./HiveParser.js";
import { AlterStatementSuffixUpdateStatsContext } from "./HiveParser.js";
import { AlterStatementChangeColPositionContext } from "./HiveParser.js";
import { AlterStatementSuffixAddPartitionsContext } from "./HiveParser.js";
import { AlterStatementSuffixAddPartitionsElementContext } from "./HiveParser.js";
import { AlterStatementSuffixTouchContext } from "./HiveParser.js";
import { AlterStatementSuffixArchiveContext } from "./HiveParser.js";
import { AlterStatementSuffixUnArchiveContext } from "./HiveParser.js";
import { PartitionLocationContext } from "./HiveParser.js";
import { AlterStatementSuffixDropPartitionsContext } from "./HiveParser.js";
import { AlterStatementSuffixPropertiesContext } from "./HiveParser.js";
import { AlterViewSuffixPropertiesContext } from "./HiveParser.js";
import { AlterStatementSuffixSerdePropertiesContext } from "./HiveParser.js";
import { TablePartitionPrefixContext } from "./HiveParser.js";
import { AlterStatementSuffixFileFormatContext } from "./HiveParser.js";
import { AlterStatementSuffixClusterbySortbyContext } from "./HiveParser.js";
import { AlterTblPartitionStatementSuffixSkewedLocationContext } from "./HiveParser.js";
import { SkewedLocationsContext } from "./HiveParser.js";
import { SkewedLocationsListContext } from "./HiveParser.js";
import { SkewedLocationMapContext } from "./HiveParser.js";
import { AlterStatementSuffixLocationContext } from "./HiveParser.js";
import { AlterStatementSuffixSkewedbyContext } from "./HiveParser.js";
import { AlterStatementSuffixExchangePartitionContext } from "./HiveParser.js";
import { AlterStatementSuffixRenamePartContext } from "./HiveParser.js";
import { AlterStatementSuffixStatsPartContext } from "./HiveParser.js";
import { AlterStatementSuffixMergeFilesContext } from "./HiveParser.js";
import { AlterStatementSuffixBucketNumContext } from "./HiveParser.js";
import { BlockingContext } from "./HiveParser.js";
import { CompactPoolContext } from "./HiveParser.js";
import { AlterStatementSuffixCompactContext } from "./HiveParser.js";
import { AlterStatementSuffixSetOwnerContext } from "./HiveParser.js";
import { AlterStatementSuffixSetPartSpecContext } from "./HiveParser.js";
import { AlterStatementSuffixExecuteContext } from "./HiveParser.js";
import { FileFormatContext } from "./HiveParser.js";
import { AlterDataConnectorStatementSuffixContext } from "./HiveParser.js";
import { AlterDataConnectorSuffixPropertiesContext } from "./HiveParser.js";
import { AlterDataConnectorSuffixSetOwnerContext } from "./HiveParser.js";
import { AlterDataConnectorSuffixSetUrlContext } from "./HiveParser.js";
import { LikeTableOrFileContext } from "./HiveParser.js";
import { CreateTableStatementContext } from "./HiveParser.js";
import { CreateDataConnectorStatementContext } from "./HiveParser.js";
import { DataConnectorCommentContext } from "./HiveParser.js";
import { DataConnectorUrlContext } from "./HiveParser.js";
import { DataConnectorTypeContext } from "./HiveParser.js";
import { DcPropertiesContext } from "./HiveParser.js";
import { DropDataConnectorStatementContext } from "./HiveParser.js";
import { TableAllColumnsContext } from "./HiveParser.js";
import { TableOrColumnContext } from "./HiveParser.js";
import { DefaultValueContext } from "./HiveParser.js";
import { ExpressionListContext } from "./HiveParser.js";
import { AliasListContext } from "./HiveParser.js";
import { FromClauseContext } from "./HiveParser.js";
import { FromSourceContext } from "./HiveParser.js";
import { AtomjoinSourceContext } from "./HiveParser.js";
import { JoinSourceContext } from "./HiveParser.js";
import { JoinSourcePartContext } from "./HiveParser.js";
import { UniqueJoinSourceContext } from "./HiveParser.js";
import { UniqueJoinExprContext } from "./HiveParser.js";
import { UniqueJoinTokenContext } from "./HiveParser.js";
import { JoinTokenContext } from "./HiveParser.js";
import { LateralViewContext } from "./HiveParser.js";
import { TableAliasContext } from "./HiveParser.js";
import { TableBucketSampleContext } from "./HiveParser.js";
import { SplitSampleContext } from "./HiveParser.js";
import { TableSampleContext } from "./HiveParser.js";
import { TableSourceContext } from "./HiveParser.js";
import { AsOfClauseContext } from "./HiveParser.js";
import { UniqueJoinTableSourceContext } from "./HiveParser.js";
import { TableNameContext } from "./HiveParser.js";
import { DataBaseNameContext } from "./HiveParser.js";
import { ViewNameContext } from "./HiveParser.js";
import { SubQuerySourceContext } from "./HiveParser.js";
import { PartitioningSpecContext } from "./HiveParser.js";
import { PartitionTableFunctionSourceContext } from "./HiveParser.js";
import { PartitionedTableFunctionContext } from "./HiveParser.js";
import { WhereClauseContext } from "./HiveParser.js";
import { SearchConditionContext } from "./HiveParser.js";
import { ValuesSourceContext } from "./HiveParser.js";
import { ValuesClauseContext } from "./HiveParser.js";
import { ValuesTableConstructorContext } from "./HiveParser.js";
import { ValueRowConstructorContext } from "./HiveParser.js";
import { FirstValueRowConstructorContext } from "./HiveParser.js";
import { VirtualTableSourceContext } from "./HiveParser.js";
import { SelectClauseContext } from "./HiveParser.js";
import { All_distinctContext } from "./HiveParser.js";
import { SelectListContext } from "./HiveParser.js";
import { SelectTrfmClauseContext } from "./HiveParser.js";
import { SelectItemContext } from "./HiveParser.js";
import { TrfmClauseContext } from "./HiveParser.js";
import { SelectExpressionContext } from "./HiveParser.js";
import { SelectExpressionListContext } from "./HiveParser.js";
import { Window_clauseContext } from "./HiveParser.js";
import { Window_defnContext } from "./HiveParser.js";
import { Window_specificationContext } from "./HiveParser.js";
import { Window_frameContext } from "./HiveParser.js";
import { Window_range_expressionContext } from "./HiveParser.js";
import { Window_value_expressionContext } from "./HiveParser.js";
import { Window_frame_start_boundaryContext } from "./HiveParser.js";
import { Window_frame_boundaryContext } from "./HiveParser.js";
import { GroupByClauseContext } from "./HiveParser.js";
import { Groupby_expressionContext } from "./HiveParser.js";
import { GroupByEmptyContext } from "./HiveParser.js";
import { RollupStandardContext } from "./HiveParser.js";
import { RollupOldSyntaxContext } from "./HiveParser.js";
import { GroupingSetExpressionContext } from "./HiveParser.js";
import { GroupingSetExpressionMultipleContext } from "./HiveParser.js";
import { GroupingExpressionSingleContext } from "./HiveParser.js";
import { HavingClauseContext } from "./HiveParser.js";
import { QualifyClauseContext } from "./HiveParser.js";
import { HavingConditionContext } from "./HiveParser.js";
import { ExpressionsInParenthesisContext } from "./HiveParser.js";
import { ExpressionsNotInParenthesisContext } from "./HiveParser.js";
import { ExpressionPartContext } from "./HiveParser.js";
import { ExpressionOrDefaultContext } from "./HiveParser.js";
import { FirstExpressionsWithAliasContext } from "./HiveParser.js";
import { ExpressionWithAliasContext } from "./HiveParser.js";
import { ExpressionsContext } from "./HiveParser.js";
import { ColumnRefOrderInParenthesisContext } from "./HiveParser.js";
import { ColumnRefOrderNotInParenthesisContext } from "./HiveParser.js";
import { OrderByClauseContext } from "./HiveParser.js";
import { ClusterByClauseContext } from "./HiveParser.js";
import { PartitionByClauseContext } from "./HiveParser.js";
import { DistributeByClauseContext } from "./HiveParser.js";
import { SortByClauseContext } from "./HiveParser.js";
import { TrimFunctionContext } from "./HiveParser.js";
import { Function_Context } from "./HiveParser.js";
import { Null_treatmentContext } from "./HiveParser.js";
import { FunctionNameContext } from "./HiveParser.js";
import { CastExpressionContext } from "./HiveParser.js";
import { CaseExpressionContext } from "./HiveParser.js";
import { WhenExpressionContext } from "./HiveParser.js";
import { FloorExpressionContext } from "./HiveParser.js";
import { FloorDateQualifiersContext } from "./HiveParser.js";
import { ExtractExpressionContext } from "./HiveParser.js";
import { TimeQualifiersContext } from "./HiveParser.js";
import { ConstantContext } from "./HiveParser.js";
import { PrepareStmtParamContext } from "./HiveParser.js";
import { ParameterIdxContext } from "./HiveParser.js";
import { StringLiteralSequenceContext } from "./HiveParser.js";
import { CharSetStringLiteralContext } from "./HiveParser.js";
import { DateLiteralContext } from "./HiveParser.js";
import { TimestampLiteralContext } from "./HiveParser.js";
import { TimestampLocalTZLiteralContext } from "./HiveParser.js";
import { IntervalValueContext } from "./HiveParser.js";
import { IntervalLiteralContext } from "./HiveParser.js";
import { IntervalExpressionContext } from "./HiveParser.js";
import { IntervalQualifiersContext } from "./HiveParser.js";
import { ExpressionContext } from "./HiveParser.js";
import { AtomExpressionContext } from "./HiveParser.js";
import { PrecedenceFieldExpressionContext } from "./HiveParser.js";
import { PrecedenceUnaryOperatorContext } from "./HiveParser.js";
import { PrecedenceUnaryPrefixExpressionContext } from "./HiveParser.js";
import { PrecedenceBitwiseXorOperatorContext } from "./HiveParser.js";
import { PrecedenceBitwiseXorExpressionContext } from "./HiveParser.js";
import { PrecedenceStarOperatorContext } from "./HiveParser.js";
import { PrecedenceStarExpressionContext } from "./HiveParser.js";
import { PrecedencePlusOperatorContext } from "./HiveParser.js";
import { PrecedencePlusExpressionContext } from "./HiveParser.js";
import { PrecedenceConcatenateOperatorContext } from "./HiveParser.js";
import { PrecedenceConcatenateExpressionContext } from "./HiveParser.js";
import { PrecedenceAmpersandOperatorContext } from "./HiveParser.js";
import { PrecedenceAmpersandExpressionContext } from "./HiveParser.js";
import { PrecedenceBitwiseOrOperatorContext } from "./HiveParser.js";
import { PrecedenceBitwiseOrExpressionContext } from "./HiveParser.js";
import { PrecedenceRegexpOperatorContext } from "./HiveParser.js";
import { PrecedenceSimilarOperatorContext } from "./HiveParser.js";
import { SubQueryExpressionContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionMainContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionPartContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionAtomContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionQuantifierPredicateContext } from "./HiveParser.js";
import { QuantifierTypeContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionInContext } from "./HiveParser.js";
import { PrecedenceSimilarExpressionPartNotContext } from "./HiveParser.js";
import { PrecedenceDistinctOperatorContext } from "./HiveParser.js";
import { PrecedenceEqualOperatorContext } from "./HiveParser.js";
import { PrecedenceEqualExpressionContext } from "./HiveParser.js";
import { IsConditionContext } from "./HiveParser.js";
import { PrecedenceUnarySuffixExpressionContext } from "./HiveParser.js";
import { PrecedenceNotOperatorContext } from "./HiveParser.js";
import { PrecedenceNotExpressionContext } from "./HiveParser.js";
import { PrecedenceAndOperatorContext } from "./HiveParser.js";
import { PrecedenceAndExpressionContext } from "./HiveParser.js";
import { PrecedenceOrOperatorContext } from "./HiveParser.js";
import { PrecedenceOrExpressionContext } from "./HiveParser.js";
import { BooleanValueContext } from "./HiveParser.js";
import { BooleanValueTokContext } from "./HiveParser.js";
import { TableOrPartitionContext } from "./HiveParser.js";
import { PartitionSpecContext } from "./HiveParser.js";
import { PartitionValContext } from "./HiveParser.js";
import { PartitionSelectorSpecContext } from "./HiveParser.js";
import { PartitionSelectorValContext } from "./HiveParser.js";
import { PartitionSelectorOperatorContext } from "./HiveParser.js";
import { SubQuerySelectorOperatorContext } from "./HiveParser.js";
import { SysFuncNamesContext } from "./HiveParser.js";
import { DescFuncNamesContext } from "./HiveParser.js";
import { Id_Context } from "./HiveParser.js";
import { FunctionIdentifierContext } from "./HiveParser.js";
import { PrincipalIdentifierContext } from "./HiveParser.js";
import { NonReservedContext } from "./HiveParser.js";
import { Sql11ReservedKeywordsUsedAsFunctionNameContext } from "./HiveParser.js";
import { HintContext } from "./HiveParser.js";
import { HintListContext } from "./HiveParser.js";
import { HintItemContext } from "./HiveParser.js";
import { HintNameContext } from "./HiveParser.js";
import { HintArgsContext } from "./HiveParser.js";
import { HintArgNameContext } from "./HiveParser.js";
import { PrepareStatementContext } from "./HiveParser.js";
import { ExecuteStatementContext } from "./HiveParser.js";
import { ExecuteParamListContext } from "./HiveParser.js";
import { ResourcePlanDdlStatementsContext } from "./HiveParser.js";
import { RpAssignContext } from "./HiveParser.js";
import { RpAssignListContext } from "./HiveParser.js";
import { RpUnassignContext } from "./HiveParser.js";
import { RpUnassignListContext } from "./HiveParser.js";
import { CreateResourcePlanStatementContext } from "./HiveParser.js";
import { WithReplaceContext } from "./HiveParser.js";
import { ActivateContext } from "./HiveParser.js";
import { EnableContext } from "./HiveParser.js";
import { DisableContext } from "./HiveParser.js";
import { UnmanagedContext } from "./HiveParser.js";
import { AlterResourcePlanStatementContext } from "./HiveParser.js";
import { GlobalWmStatementContext } from "./HiveParser.js";
import { ReplaceResourcePlanStatementContext } from "./HiveParser.js";
import { DropResourcePlanStatementContext } from "./HiveParser.js";
import { PoolPathContext } from "./HiveParser.js";
import { TriggerExpressionContext } from "./HiveParser.js";
import { TriggerExpressionStandaloneContext } from "./HiveParser.js";
import { TriggerOrExpressionContext } from "./HiveParser.js";
import { TriggerAndExpressionContext } from "./HiveParser.js";
import { TriggerAtomExpressionContext } from "./HiveParser.js";
import { TriggerLiteralContext } from "./HiveParser.js";
import { ComparisionOperatorContext } from "./HiveParser.js";
import { TriggerActionExpressionContext } from "./HiveParser.js";
import { TriggerActionExpressionStandaloneContext } from "./HiveParser.js";
import { CreateTriggerStatementContext } from "./HiveParser.js";
import { AlterTriggerStatementContext } from "./HiveParser.js";
import { DropTriggerStatementContext } from "./HiveParser.js";
import { PoolAssignContext } from "./HiveParser.js";
import { PoolAssignListContext } from "./HiveParser.js";
import { CreatePoolStatementContext } from "./HiveParser.js";
import { AlterPoolStatementContext } from "./HiveParser.js";
import { DropPoolStatementContext } from "./HiveParser.js";
import { CreateMappingStatementContext } from "./HiveParser.js";
import { AlterMappingStatementContext } from "./HiveParser.js";
import { DropMappingStatementContext } from "./HiveParser.js";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `HiveParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export class HiveParserVisitor<Result> extends AbstractParseTreeVisitor<Result> {
    /**
     * Visit a parse tree produced by `HiveParser.program`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProgram?: (ctx: ProgramContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.statement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStatement?: (ctx: StatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.explainStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExplainStatement?: (ctx: ExplainStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.explainOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExplainOption?: (ctx: ExplainOptionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.vectorizationOnly`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVectorizationOnly?: (ctx: VectorizationOnlyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.vectorizatonDetail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVectorizatonDetail?: (ctx: VectorizatonDetailContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.execStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExecStatement?: (ctx: ExecStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.loadStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoadStatement?: (ctx: LoadStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replicationClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplicationClause?: (ctx: ReplicationClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.exportStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExportStatement?: (ctx: ExportStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.importStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitImportStatement?: (ctx: ImportStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replDumpStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplDumpStatement?: (ctx: ReplDumpStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replDbPolicy`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplDbPolicy?: (ctx: ReplDbPolicyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replLoadStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplLoadStatement?: (ctx: ReplLoadStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replConfigs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplConfigs?: (ctx: ReplConfigsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replConfigsList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplConfigsList?: (ctx: ReplConfigsListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replTableLevelPolicy`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplTableLevelPolicy?: (ctx: ReplTableLevelPolicyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replStatusStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplStatusStatement?: (ctx: ReplStatusStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.ddlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDdlStatement?: (ctx: DdlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.ifExists`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIfExists?: (ctx: IfExistsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.restrictOrCascade`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRestrictOrCascade?: (ctx: RestrictOrCascadeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.ifNotExists`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIfNotExists?: (ctx: IfNotExistsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.force`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitForce?: (ctx: ForceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rewriteEnabled`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRewriteEnabled?: (ctx: RewriteEnabledContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rewriteDisabled`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRewriteDisabled?: (ctx: RewriteDisabledContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.storedAsDirs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStoredAsDirs?: (ctx: StoredAsDirsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.orReplace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrReplace?: (ctx: OrReplaceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createDatabaseStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateDatabaseStatement?: (ctx: CreateDatabaseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dbLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDbLocation?: (ctx: DbLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dbManagedLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDbManagedLocation?: (ctx: DbManagedLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dbProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDbProperties?: (ctx: DbPropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dbPropertiesList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDbPropertiesList?: (ctx: DbPropertiesListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dbConnectorName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDbConnectorName?: (ctx: DbConnectorNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.switchDatabaseStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSwitchDatabaseStatement?: (ctx: SwitchDatabaseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropDatabaseStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropDatabaseStatement?: (ctx: DropDatabaseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.databaseComment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDatabaseComment?: (ctx: DatabaseCommentContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.truncateTableStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTruncateTableStatement?: (ctx: TruncateTableStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropTableStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropTableStatement?: (ctx: DropTableStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.inputFileFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInputFileFormat?: (ctx: InputFileFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tabTypeExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTabTypeExpr?: (ctx: TabTypeExprContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partTypeExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartTypeExpr?: (ctx: PartTypeExprContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tabPartColTypeExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTabPartColTypeExpr?: (ctx: TabPartColTypeExprContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.descStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDescStatement?: (ctx: DescStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.analyzeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAnalyzeStatement?: (ctx: AnalyzeStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.from_in`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFrom_in?: (ctx: From_inContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.db_schema`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDb_schema?: (ctx: Db_schemaContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowStatement?: (ctx: ShowStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showTablesFilterExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowTablesFilterExpr?: (ctx: ShowTablesFilterExprContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.lockStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockStatement?: (ctx: LockStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.lockDatabase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockDatabase?: (ctx: LockDatabaseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.lockMode`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockMode?: (ctx: LockModeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.unlockStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnlockStatement?: (ctx: UnlockStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.unlockDatabase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnlockDatabase?: (ctx: UnlockDatabaseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createRoleStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateRoleStatement?: (ctx: CreateRoleStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropRoleStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropRoleStatement?: (ctx: DropRoleStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.grantPrivileges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGrantPrivileges?: (ctx: GrantPrivilegesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.revokePrivileges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRevokePrivileges?: (ctx: RevokePrivilegesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.grantRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGrantRole?: (ctx: GrantRoleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.revokeRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRevokeRole?: (ctx: RevokeRoleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showRoleGrants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowRoleGrants?: (ctx: ShowRoleGrantsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showRoles`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowRoles?: (ctx: ShowRolesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showCurrentRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCurrentRole?: (ctx: ShowCurrentRoleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.setRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetRole?: (ctx: SetRoleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showGrants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowGrants?: (ctx: ShowGrantsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showRolePrincipals`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowRolePrincipals?: (ctx: ShowRolePrincipalsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privilegeIncludeColObject`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilegeIncludeColObject?: (ctx: PrivilegeIncludeColObjectContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privilegeObject`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilegeObject?: (ctx: PrivilegeObjectContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privObject`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivObject?: (ctx: PrivObjectContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privObjectCols`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivObjectCols?: (ctx: PrivObjectColsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privilegeList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilegeList?: (ctx: PrivilegeListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privlegeDef`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivlegeDef?: (ctx: PrivlegeDefContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.privilegeType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilegeType?: (ctx: PrivilegeTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.principalSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrincipalSpecification?: (ctx: PrincipalSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.principalName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrincipalName?: (ctx: PrincipalNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.withGrantOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithGrantOption?: (ctx: WithGrantOptionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.grantOptionFor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGrantOptionFor?: (ctx: GrantOptionForContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.adminOptionFor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAdminOptionFor?: (ctx: AdminOptionForContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.withAdminOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithAdminOption?: (ctx: WithAdminOptionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.metastoreCheck`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMetastoreCheck?: (ctx: MetastoreCheckContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.resourceList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResourceList?: (ctx: ResourceListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.resource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResource?: (ctx: ResourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.resourceType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResourceType?: (ctx: ResourceTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createFunctionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateFunctionStatement?: (ctx: CreateFunctionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropFunctionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropFunctionStatement?: (ctx: DropFunctionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.reloadFunctionsStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReloadFunctionsStatement?: (ctx: ReloadFunctionsStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createMacroStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateMacroStatement?: (ctx: CreateMacroStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropMacroStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropMacroStatement?: (ctx: DropMacroStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createViewStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateViewStatement?: (ctx: CreateViewStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewPartition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewPartition?: (ctx: ViewPartitionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewOrganization`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewOrganization?: (ctx: ViewOrganizationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewClusterSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewClusterSpec?: (ctx: ViewClusterSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewComplexSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewComplexSpec?: (ctx: ViewComplexSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewDistSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewDistSpec?: (ctx: ViewDistSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewSortSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewSortSpec?: (ctx: ViewSortSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropViewStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropViewStatement?: (ctx: DropViewStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createMaterializedViewStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateMaterializedViewStatement?: (ctx: CreateMaterializedViewStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropMaterializedViewStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropMaterializedViewStatement?: (ctx: DropMaterializedViewStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createScheduledQueryStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateScheduledQueryStatement?: (ctx: CreateScheduledQueryStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropScheduledQueryStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropScheduledQueryStatement?: (ctx: DropScheduledQueryStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterScheduledQueryStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterScheduledQueryStatement?: (ctx: AlterScheduledQueryStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterScheduledQueryChange`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterScheduledQueryChange?: (ctx: AlterScheduledQueryChangeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.scheduleSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitScheduleSpec?: (ctx: ScheduleSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.executedAsSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExecutedAsSpec?: (ctx: ExecutedAsSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.definedAsSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefinedAsSpec?: (ctx: DefinedAsSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showFunctionIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowFunctionIdentifier?: (ctx: ShowFunctionIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.showStmtIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowStmtIdentifier?: (ctx: ShowStmtIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableComment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableComment?: (ctx: TableCommentContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createTablePartitionSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTablePartitionSpec?: (ctx: CreateTablePartitionSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createTablePartitionColumnTypeSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTablePartitionColumnTypeSpec?: (ctx: CreateTablePartitionColumnTypeSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createTablePartitionColumnSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTablePartitionColumnSpec?: (ctx: CreateTablePartitionColumnSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionTransformSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionTransformSpec?: (ctx: PartitionTransformSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameTransformConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameTransformConstraint?: (ctx: ColumnNameTransformConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionTransformType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionTransformType?: (ctx: PartitionTransformTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableBuckets`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableBuckets?: (ctx: TableBucketsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableImplBuckets`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableImplBuckets?: (ctx: TableImplBucketsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableSkewed`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSkewed?: (ctx: TableSkewedContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rowFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRowFormat?: (ctx: RowFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.recordReader`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRecordReader?: (ctx: RecordReaderContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.recordWriter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRecordWriter?: (ctx: RecordWriterContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rowFormatSerde`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRowFormatSerde?: (ctx: RowFormatSerdeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rowFormatDelimited`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRowFormatDelimited?: (ctx: RowFormatDelimitedContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableRowFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableRowFormat?: (ctx: TableRowFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tablePropertiesPrefixed`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablePropertiesPrefixed?: (ctx: TablePropertiesPrefixedContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableProperties?: (ctx: TablePropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tablePropertiesList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablePropertiesList?: (ctx: TablePropertiesListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.keyValueProperty`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKeyValueProperty?: (ctx: KeyValuePropertyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.keyProperty`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKeyProperty?: (ctx: KeyPropertyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableRowFormatFieldIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableRowFormatFieldIdentifier?: (ctx: TableRowFormatFieldIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableRowFormatCollItemsIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableRowFormatCollItemsIdentifier?: (ctx: TableRowFormatCollItemsIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableRowFormatMapKeysIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableRowFormatMapKeysIdentifier?: (ctx: TableRowFormatMapKeysIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableRowFormatLinesIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableRowFormatLinesIdentifier?: (ctx: TableRowFormatLinesIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableRowNullFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableRowNullFormat?: (ctx: TableRowNullFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableFileFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableFileFormat?: (ctx: TableFileFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableLocation?: (ctx: TableLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameTypeList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameTypeList?: (ctx: ColumnNameTypeListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameTypeOrConstraintList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameTypeOrConstraintList?: (ctx: ColumnNameTypeOrConstraintListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameColonTypeList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameColonTypeList?: (ctx: ColumnNameColonTypeListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameList?: (ctx: ColumnNameListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnName?: (ctx: ColumnNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dateVariable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDateVariable?: (ctx: DateVariableContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.extColumnName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExtColumnName?: (ctx: ExtColumnNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameOrderList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameOrderList?: (ctx: ColumnNameOrderListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnParenthesesList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnParenthesesList?: (ctx: ColumnParenthesesListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.enableValidateSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnableValidateSpecification?: (ctx: EnableValidateSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.enableSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnableSpecification?: (ctx: EnableSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.validateSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValidateSpecification?: (ctx: ValidateSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.enforcedSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnforcedSpecification?: (ctx: EnforcedSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.relySpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRelySpecification?: (ctx: RelySpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateConstraint?: (ctx: CreateConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterConstraintWithName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterConstraintWithName?: (ctx: AlterConstraintWithNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableLevelConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableLevelConstraint?: (ctx: TableLevelConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.pkUkConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPkUkConstraint?: (ctx: PkUkConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.checkConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCheckConstraint?: (ctx: CheckConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createForeignKey`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateForeignKey?: (ctx: CreateForeignKeyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterForeignKeyWithName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterForeignKeyWithName?: (ctx: AlterForeignKeyWithNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedValueElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedValueElement?: (ctx: SkewedValueElementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedColumnValuePairList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedColumnValuePairList?: (ctx: SkewedColumnValuePairListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedColumnValuePair`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedColumnValuePair?: (ctx: SkewedColumnValuePairContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedColumnValues`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedColumnValues?: (ctx: SkewedColumnValuesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedColumnValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedColumnValue?: (ctx: SkewedColumnValueContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedValueLocationElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedValueLocationElement?: (ctx: SkewedValueLocationElementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.orderSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrderSpecification?: (ctx: OrderSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.nullOrdering`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNullOrdering?: (ctx: NullOrderingContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameOrder`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameOrder?: (ctx: ColumnNameOrderContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameCommentList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameCommentList?: (ctx: ColumnNameCommentListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameComment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameComment?: (ctx: ColumnNameCommentContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.orderSpecificationRewrite`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrderSpecificationRewrite?: (ctx: OrderSpecificationRewriteContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnRefOrder`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnRefOrder?: (ctx: ColumnRefOrderContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameType?: (ctx: ColumnNameTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameTypeOrConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameTypeOrConstraint?: (ctx: ColumnNameTypeOrConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableConstraint?: (ctx: TableConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameTypeConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameTypeConstraint?: (ctx: ColumnNameTypeConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnConstraint?: (ctx: ColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.foreignKeyConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitForeignKeyConstraint?: (ctx: ForeignKeyConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.colConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColConstraint?: (ctx: ColConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterColumnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterColumnConstraint?: (ctx: AlterColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterForeignKeyConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterForeignKeyConstraint?: (ctx: AlterForeignKeyConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterColConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterColConstraint?: (ctx: AlterColConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnConstraintType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnConstraintType?: (ctx: ColumnConstraintTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.defaultVal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefaultVal?: (ctx: DefaultValContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableConstraintType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableConstraintType?: (ctx: TableConstraintTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.constraintOptsCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstraintOptsCreate?: (ctx: ConstraintOptsCreateContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.constraintOptsAlter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstraintOptsAlter?: (ctx: ConstraintOptsAlterContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnNameColonType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameColonType?: (ctx: ColumnNameColonTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.colType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColType?: (ctx: ColTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.colTypeList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColTypeList?: (ctx: ColTypeListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.type`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitType?: (ctx: TypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.primitiveType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrimitiveType?: (ctx: PrimitiveTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.listType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitListType?: (ctx: ListTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.structType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStructType?: (ctx: StructTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.mapType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMapType?: (ctx: MapTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.unionType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnionType?: (ctx: UnionTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.setOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetOperator?: (ctx: SetOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.queryStatementExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryStatementExpression?: (ctx: QueryStatementExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.queryStatementExpressionBody`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryStatementExpressionBody?: (ctx: QueryStatementExpressionBodyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.withClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithClause?: (ctx: WithClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.cteStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCteStatement?: (ctx: CteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.fromStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFromStatement?: (ctx: FromStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.singleFromStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSingleFromStatement?: (ctx: SingleFromStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.regularBody`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRegularBody?: (ctx: RegularBodyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.atomSelectStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAtomSelectStatement?: (ctx: AtomSelectStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectStatement?: (ctx: SelectStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.setOpSelectStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetOpSelectStatement?: (ctx: SetOpSelectStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectStatementWithCTE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectStatementWithCTE?: (ctx: SelectStatementWithCTEContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.body`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBody?: (ctx: BodyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.insertClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInsertClause?: (ctx: InsertClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.destination`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDestination?: (ctx: DestinationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.limitClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLimitClause?: (ctx: LimitClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.deleteStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeleteStatement?: (ctx: DeleteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnAssignmentClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnAssignmentClause?: (ctx: ColumnAssignmentClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedencePlusExpressionOrDefault`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedencePlusExpressionOrDefault?: (ctx: PrecedencePlusExpressionOrDefaultContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.setColumnsClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetColumnsClause?: (ctx: SetColumnsClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.updateStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUpdateStatement?: (ctx: UpdateStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.sqlTransactionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSqlTransactionStatement?: (ctx: SqlTransactionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.startTransactionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStartTransactionStatement?: (ctx: StartTransactionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.transactionMode`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionMode?: (ctx: TransactionModeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.transactionAccessMode`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionAccessMode?: (ctx: TransactionAccessModeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.isolationLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIsolationLevel?: (ctx: IsolationLevelContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.levelOfIsolation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLevelOfIsolation?: (ctx: LevelOfIsolationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.commitStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCommitStatement?: (ctx: CommitStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rollbackStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRollbackStatement?: (ctx: RollbackStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.setAutoCommitStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetAutoCommitStatement?: (ctx: SetAutoCommitStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.abortTransactionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAbortTransactionStatement?: (ctx: AbortTransactionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.abortCompactionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAbortCompactionStatement?: (ctx: AbortCompactionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.mergeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMergeStatement?: (ctx: MergeStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.whenClauses`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhenClauses?: (ctx: WhenClausesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.whenNotMatchedClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhenNotMatchedClause?: (ctx: WhenNotMatchedClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.whenMatchedAndClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhenMatchedAndClause?: (ctx: WhenMatchedAndClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.whenMatchedThenClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhenMatchedThenClause?: (ctx: WhenMatchedThenClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.updateOrDelete`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUpdateOrDelete?: (ctx: UpdateOrDeleteContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.killQueryStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKillQueryStatement?: (ctx: KillQueryStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.compactionId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompactionId?: (ctx: CompactionIdContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.compactionPool`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompactionPool?: (ctx: CompactionPoolContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.compactionType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompactionType?: (ctx: CompactionTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.compactionStatus`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompactionStatus?: (ctx: CompactionStatusContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatement?: (ctx: AlterStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterTableStatementSuffix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTableStatementSuffix?: (ctx: AlterTableStatementSuffixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterTblPartitionStatementSuffix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTblPartitionStatementSuffix?: (ctx: AlterTblPartitionStatementSuffixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementPartitionKeyType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementPartitionKeyType?: (ctx: AlterStatementPartitionKeyTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterViewStatementSuffix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterViewStatementSuffix?: (ctx: AlterViewStatementSuffixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterMaterializedViewStatementSuffix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterMaterializedViewStatementSuffix?: (ctx: AlterMaterializedViewStatementSuffixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterMaterializedViewSuffixRewrite`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterMaterializedViewSuffixRewrite?: (ctx: AlterMaterializedViewSuffixRewriteContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterMaterializedViewSuffixRebuild`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterMaterializedViewSuffixRebuild?: (ctx: AlterMaterializedViewSuffixRebuildContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDatabaseStatementSuffix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDatabaseStatementSuffix?: (ctx: AlterDatabaseStatementSuffixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDatabaseSuffixProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDatabaseSuffixProperties?: (ctx: AlterDatabaseSuffixPropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDatabaseSuffixSetOwner`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDatabaseSuffixSetOwner?: (ctx: AlterDatabaseSuffixSetOwnerContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDatabaseSuffixSetLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDatabaseSuffixSetLocation?: (ctx: AlterDatabaseSuffixSetLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDatabaseSuffixSetManagedLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDatabaseSuffixSetManagedLocation?: (ctx: AlterDatabaseSuffixSetManagedLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixRename`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixRename?: (ctx: AlterStatementSuffixRenameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixAddCol`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixAddCol?: (ctx: AlterStatementSuffixAddColContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixAddConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixAddConstraint?: (ctx: AlterStatementSuffixAddConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixUpdateColumns`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixUpdateColumns?: (ctx: AlterStatementSuffixUpdateColumnsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixDropConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixDropConstraint?: (ctx: AlterStatementSuffixDropConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixRenameCol`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixRenameCol?: (ctx: AlterStatementSuffixRenameColContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixUpdateStatsCol`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixUpdateStatsCol?: (ctx: AlterStatementSuffixUpdateStatsColContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixUpdateStats`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixUpdateStats?: (ctx: AlterStatementSuffixUpdateStatsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementChangeColPosition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementChangeColPosition?: (ctx: AlterStatementChangeColPositionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixAddPartitions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixAddPartitions?: (ctx: AlterStatementSuffixAddPartitionsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixAddPartitionsElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixAddPartitionsElement?: (ctx: AlterStatementSuffixAddPartitionsElementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixTouch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixTouch?: (ctx: AlterStatementSuffixTouchContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixArchive`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixArchive?: (ctx: AlterStatementSuffixArchiveContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixUnArchive`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixUnArchive?: (ctx: AlterStatementSuffixUnArchiveContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionLocation?: (ctx: PartitionLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixDropPartitions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixDropPartitions?: (ctx: AlterStatementSuffixDropPartitionsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixProperties?: (ctx: AlterStatementSuffixPropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterViewSuffixProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterViewSuffixProperties?: (ctx: AlterViewSuffixPropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixSerdeProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixSerdeProperties?: (ctx: AlterStatementSuffixSerdePropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tablePartitionPrefix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablePartitionPrefix?: (ctx: TablePartitionPrefixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixFileFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixFileFormat?: (ctx: AlterStatementSuffixFileFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixClusterbySortby`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixClusterbySortby?: (ctx: AlterStatementSuffixClusterbySortbyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterTblPartitionStatementSuffixSkewedLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTblPartitionStatementSuffixSkewedLocation?: (ctx: AlterTblPartitionStatementSuffixSkewedLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedLocations`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedLocations?: (ctx: SkewedLocationsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedLocationsList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedLocationsList?: (ctx: SkewedLocationsListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.skewedLocationMap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSkewedLocationMap?: (ctx: SkewedLocationMapContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixLocation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixLocation?: (ctx: AlterStatementSuffixLocationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixSkewedby`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixSkewedby?: (ctx: AlterStatementSuffixSkewedbyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixExchangePartition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixExchangePartition?: (ctx: AlterStatementSuffixExchangePartitionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixRenamePart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixRenamePart?: (ctx: AlterStatementSuffixRenamePartContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixStatsPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixStatsPart?: (ctx: AlterStatementSuffixStatsPartContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixMergeFiles`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixMergeFiles?: (ctx: AlterStatementSuffixMergeFilesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixBucketNum`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixBucketNum?: (ctx: AlterStatementSuffixBucketNumContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.blocking`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBlocking?: (ctx: BlockingContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.compactPool`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompactPool?: (ctx: CompactPoolContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixCompact`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixCompact?: (ctx: AlterStatementSuffixCompactContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixSetOwner`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixSetOwner?: (ctx: AlterStatementSuffixSetOwnerContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixSetPartSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixSetPartSpec?: (ctx: AlterStatementSuffixSetPartSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterStatementSuffixExecute`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterStatementSuffixExecute?: (ctx: AlterStatementSuffixExecuteContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.fileFormat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFileFormat?: (ctx: FileFormatContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDataConnectorStatementSuffix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDataConnectorStatementSuffix?: (ctx: AlterDataConnectorStatementSuffixContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDataConnectorSuffixProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDataConnectorSuffixProperties?: (ctx: AlterDataConnectorSuffixPropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDataConnectorSuffixSetOwner`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDataConnectorSuffixSetOwner?: (ctx: AlterDataConnectorSuffixSetOwnerContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterDataConnectorSuffixSetUrl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterDataConnectorSuffixSetUrl?: (ctx: AlterDataConnectorSuffixSetUrlContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.likeTableOrFile`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLikeTableOrFile?: (ctx: LikeTableOrFileContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createTableStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTableStatement?: (ctx: CreateTableStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createDataConnectorStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateDataConnectorStatement?: (ctx: CreateDataConnectorStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dataConnectorComment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataConnectorComment?: (ctx: DataConnectorCommentContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dataConnectorUrl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataConnectorUrl?: (ctx: DataConnectorUrlContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dataConnectorType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataConnectorType?: (ctx: DataConnectorTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dcProperties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDcProperties?: (ctx: DcPropertiesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropDataConnectorStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropDataConnectorStatement?: (ctx: DropDataConnectorStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableAllColumns`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableAllColumns?: (ctx: TableAllColumnsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableOrColumn`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOrColumn?: (ctx: TableOrColumnContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.defaultValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefaultValue?: (ctx: DefaultValueContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressionList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionList?: (ctx: ExpressionListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.aliasList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAliasList?: (ctx: AliasListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.fromClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFromClause?: (ctx: FromClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.fromSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFromSource?: (ctx: FromSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.atomjoinSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAtomjoinSource?: (ctx: AtomjoinSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.joinSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJoinSource?: (ctx: JoinSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.joinSourcePart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJoinSourcePart?: (ctx: JoinSourcePartContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.uniqueJoinSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUniqueJoinSource?: (ctx: UniqueJoinSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.uniqueJoinExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUniqueJoinExpr?: (ctx: UniqueJoinExprContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.uniqueJoinToken`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUniqueJoinToken?: (ctx: UniqueJoinTokenContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.joinToken`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJoinToken?: (ctx: JoinTokenContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.lateralView`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLateralView?: (ctx: LateralViewContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableAlias`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableAlias?: (ctx: TableAliasContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableBucketSample`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableBucketSample?: (ctx: TableBucketSampleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.splitSample`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSplitSample?: (ctx: SplitSampleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableSample`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSample?: (ctx: TableSampleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSource?: (ctx: TableSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.asOfClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAsOfClause?: (ctx: AsOfClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.uniqueJoinTableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUniqueJoinTableSource?: (ctx: UniqueJoinTableSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableName?: (ctx: TableNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dataBaseName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataBaseName?: (ctx: DataBaseNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.viewName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewName?: (ctx: ViewNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.subQuerySource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubQuerySource?: (ctx: SubQuerySourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitioningSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitioningSpec?: (ctx: PartitioningSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionTableFunctionSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionTableFunctionSource?: (ctx: PartitionTableFunctionSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionedTableFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionedTableFunction?: (ctx: PartitionedTableFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.whereClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhereClause?: (ctx: WhereClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.searchCondition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSearchCondition?: (ctx: SearchConditionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.valuesSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValuesSource?: (ctx: ValuesSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.valuesClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValuesClause?: (ctx: ValuesClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.valuesTableConstructor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValuesTableConstructor?: (ctx: ValuesTableConstructorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.valueRowConstructor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValueRowConstructor?: (ctx: ValueRowConstructorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.firstValueRowConstructor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFirstValueRowConstructor?: (ctx: FirstValueRowConstructorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.virtualTableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVirtualTableSource?: (ctx: VirtualTableSourceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectClause?: (ctx: SelectClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.all_distinct`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAll_distinct?: (ctx: All_distinctContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectList?: (ctx: SelectListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectTrfmClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectTrfmClause?: (ctx: SelectTrfmClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectItem?: (ctx: SelectItemContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.trfmClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTrfmClause?: (ctx: TrfmClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectExpression?: (ctx: SelectExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.selectExpressionList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectExpressionList?: (ctx: SelectExpressionListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_clause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_clause?: (ctx: Window_clauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_defn`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_defn?: (ctx: Window_defnContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_specification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_specification?: (ctx: Window_specificationContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_frame`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_frame?: (ctx: Window_frameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_range_expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_range_expression?: (ctx: Window_range_expressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_value_expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_value_expression?: (ctx: Window_value_expressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_frame_start_boundary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_frame_start_boundary?: (ctx: Window_frame_start_boundaryContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.window_frame_boundary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindow_frame_boundary?: (ctx: Window_frame_boundaryContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.groupByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupByClause?: (ctx: GroupByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.groupby_expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupby_expression?: (ctx: Groupby_expressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.groupByEmpty`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupByEmpty?: (ctx: GroupByEmptyContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rollupStandard`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRollupStandard?: (ctx: RollupStandardContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rollupOldSyntax`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRollupOldSyntax?: (ctx: RollupOldSyntaxContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.groupingSetExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupingSetExpression?: (ctx: GroupingSetExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.groupingSetExpressionMultiple`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupingSetExpressionMultiple?: (ctx: GroupingSetExpressionMultipleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.groupingExpressionSingle`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupingExpressionSingle?: (ctx: GroupingExpressionSingleContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.havingClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHavingClause?: (ctx: HavingClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.qualifyClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQualifyClause?: (ctx: QualifyClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.havingCondition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHavingCondition?: (ctx: HavingConditionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressionsInParenthesis`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionsInParenthesis?: (ctx: ExpressionsInParenthesisContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressionsNotInParenthesis`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionsNotInParenthesis?: (ctx: ExpressionsNotInParenthesisContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressionPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionPart?: (ctx: ExpressionPartContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressionOrDefault`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionOrDefault?: (ctx: ExpressionOrDefaultContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.firstExpressionsWithAlias`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFirstExpressionsWithAlias?: (ctx: FirstExpressionsWithAliasContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressionWithAlias`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionWithAlias?: (ctx: ExpressionWithAliasContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expressions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressions?: (ctx: ExpressionsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnRefOrderInParenthesis`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnRefOrderInParenthesis?: (ctx: ColumnRefOrderInParenthesisContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.columnRefOrderNotInParenthesis`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnRefOrderNotInParenthesis?: (ctx: ColumnRefOrderNotInParenthesisContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.orderByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrderByClause?: (ctx: OrderByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.clusterByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClusterByClause?: (ctx: ClusterByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionByClause?: (ctx: PartitionByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.distributeByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDistributeByClause?: (ctx: DistributeByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.sortByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSortByClause?: (ctx: SortByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.trimFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTrimFunction?: (ctx: TrimFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.function_`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunction_?: (ctx: Function_Context) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.null_treatment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNull_treatment?: (ctx: Null_treatmentContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.functionName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionName?: (ctx: FunctionNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.castExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCastExpression?: (ctx: CastExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.caseExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCaseExpression?: (ctx: CaseExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.whenExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhenExpression?: (ctx: WhenExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.floorExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFloorExpression?: (ctx: FloorExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.floorDateQualifiers`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFloorDateQualifiers?: (ctx: FloorDateQualifiersContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.extractExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExtractExpression?: (ctx: ExtractExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.timeQualifiers`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTimeQualifiers?: (ctx: TimeQualifiersContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.constant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstant?: (ctx: ConstantContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.prepareStmtParam`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrepareStmtParam?: (ctx: PrepareStmtParamContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.parameterIdx`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParameterIdx?: (ctx: ParameterIdxContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.stringLiteralSequence`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringLiteralSequence?: (ctx: StringLiteralSequenceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.charSetStringLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCharSetStringLiteral?: (ctx: CharSetStringLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dateLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDateLiteral?: (ctx: DateLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.timestampLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTimestampLiteral?: (ctx: TimestampLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.timestampLocalTZLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTimestampLocalTZLiteral?: (ctx: TimestampLocalTZLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.intervalValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalValue?: (ctx: IntervalValueContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.intervalLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalLiteral?: (ctx: IntervalLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.intervalExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalExpression?: (ctx: IntervalExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.intervalQualifiers`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalQualifiers?: (ctx: IntervalQualifiersContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpression?: (ctx: ExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.atomExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAtomExpression?: (ctx: AtomExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceFieldExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceFieldExpression?: (ctx: PrecedenceFieldExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceUnaryOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceUnaryOperator?: (ctx: PrecedenceUnaryOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceUnaryPrefixExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceUnaryPrefixExpression?: (ctx: PrecedenceUnaryPrefixExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceBitwiseXorOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceBitwiseXorOperator?: (ctx: PrecedenceBitwiseXorOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceBitwiseXorExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceBitwiseXorExpression?: (ctx: PrecedenceBitwiseXorExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceStarOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceStarOperator?: (ctx: PrecedenceStarOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceStarExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceStarExpression?: (ctx: PrecedenceStarExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedencePlusOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedencePlusOperator?: (ctx: PrecedencePlusOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedencePlusExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedencePlusExpression?: (ctx: PrecedencePlusExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceConcatenateOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceConcatenateOperator?: (ctx: PrecedenceConcatenateOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceConcatenateExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceConcatenateExpression?: (ctx: PrecedenceConcatenateExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceAmpersandOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceAmpersandOperator?: (ctx: PrecedenceAmpersandOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceAmpersandExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceAmpersandExpression?: (ctx: PrecedenceAmpersandExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceBitwiseOrOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceBitwiseOrOperator?: (ctx: PrecedenceBitwiseOrOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceBitwiseOrExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceBitwiseOrExpression?: (ctx: PrecedenceBitwiseOrExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceRegexpOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceRegexpOperator?: (ctx: PrecedenceRegexpOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarOperator?: (ctx: PrecedenceSimilarOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.subQueryExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubQueryExpression?: (ctx: SubQueryExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpression?: (ctx: PrecedenceSimilarExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpressionMain`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpressionMain?: (ctx: PrecedenceSimilarExpressionMainContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpressionPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpressionPart?: (ctx: PrecedenceSimilarExpressionPartContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpressionAtom?: (ctx: PrecedenceSimilarExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpressionQuantifierPredicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpressionQuantifierPredicate?: (ctx: PrecedenceSimilarExpressionQuantifierPredicateContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.quantifierType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQuantifierType?: (ctx: QuantifierTypeContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpressionIn`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpressionIn?: (ctx: PrecedenceSimilarExpressionInContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceSimilarExpressionPartNot`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceSimilarExpressionPartNot?: (ctx: PrecedenceSimilarExpressionPartNotContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceDistinctOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceDistinctOperator?: (ctx: PrecedenceDistinctOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceEqualOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceEqualOperator?: (ctx: PrecedenceEqualOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceEqualExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceEqualExpression?: (ctx: PrecedenceEqualExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.isCondition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIsCondition?: (ctx: IsConditionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceUnarySuffixExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceUnarySuffixExpression?: (ctx: PrecedenceUnarySuffixExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceNotOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceNotOperator?: (ctx: PrecedenceNotOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceNotExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceNotExpression?: (ctx: PrecedenceNotExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceAndOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceAndOperator?: (ctx: PrecedenceAndOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceAndExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceAndExpression?: (ctx: PrecedenceAndExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceOrOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceOrOperator?: (ctx: PrecedenceOrOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.precedenceOrExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrecedenceOrExpression?: (ctx: PrecedenceOrExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.booleanValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBooleanValue?: (ctx: BooleanValueContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.booleanValueTok`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBooleanValueTok?: (ctx: BooleanValueTokContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.tableOrPartition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOrPartition?: (ctx: TableOrPartitionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionSpec?: (ctx: PartitionSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionVal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionVal?: (ctx: PartitionValContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionSelectorSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionSelectorSpec?: (ctx: PartitionSelectorSpecContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionSelectorVal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionSelectorVal?: (ctx: PartitionSelectorValContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.partitionSelectorOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionSelectorOperator?: (ctx: PartitionSelectorOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.subQuerySelectorOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubQuerySelectorOperator?: (ctx: SubQuerySelectorOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.sysFuncNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSysFuncNames?: (ctx: SysFuncNamesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.descFuncNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDescFuncNames?: (ctx: DescFuncNamesContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.id_`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitId_?: (ctx: Id_Context) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.functionIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionIdentifier?: (ctx: FunctionIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.principalIdentifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrincipalIdentifier?: (ctx: PrincipalIdentifierContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.nonReserved`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNonReserved?: (ctx: NonReservedContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.sql11ReservedKeywordsUsedAsFunctionName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSql11ReservedKeywordsUsedAsFunctionName?: (ctx: Sql11ReservedKeywordsUsedAsFunctionNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.hint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHint?: (ctx: HintContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.hintList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHintList?: (ctx: HintListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.hintItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHintItem?: (ctx: HintItemContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.hintName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHintName?: (ctx: HintNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.hintArgs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHintArgs?: (ctx: HintArgsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.hintArgName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHintArgName?: (ctx: HintArgNameContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.prepareStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrepareStatement?: (ctx: PrepareStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.executeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExecuteStatement?: (ctx: ExecuteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.executeParamList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExecuteParamList?: (ctx: ExecuteParamListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.resourcePlanDdlStatements`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResourcePlanDdlStatements?: (ctx: ResourcePlanDdlStatementsContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rpAssign`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRpAssign?: (ctx: RpAssignContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rpAssignList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRpAssignList?: (ctx: RpAssignListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rpUnassign`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRpUnassign?: (ctx: RpUnassignContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.rpUnassignList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRpUnassignList?: (ctx: RpUnassignListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createResourcePlanStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateResourcePlanStatement?: (ctx: CreateResourcePlanStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.withReplace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithReplace?: (ctx: WithReplaceContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.activate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitActivate?: (ctx: ActivateContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.enable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnable?: (ctx: EnableContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.disable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDisable?: (ctx: DisableContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.unmanaged`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnmanaged?: (ctx: UnmanagedContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterResourcePlanStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterResourcePlanStatement?: (ctx: AlterResourcePlanStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.globalWmStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGlobalWmStatement?: (ctx: GlobalWmStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.replaceResourcePlanStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplaceResourcePlanStatement?: (ctx: ReplaceResourcePlanStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropResourcePlanStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropResourcePlanStatement?: (ctx: DropResourcePlanStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.poolPath`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPoolPath?: (ctx: PoolPathContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerExpression?: (ctx: TriggerExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerExpressionStandalone`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerExpressionStandalone?: (ctx: TriggerExpressionStandaloneContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerOrExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerOrExpression?: (ctx: TriggerOrExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerAndExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerAndExpression?: (ctx: TriggerAndExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerAtomExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerAtomExpression?: (ctx: TriggerAtomExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerLiteral?: (ctx: TriggerLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.comparisionOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitComparisionOperator?: (ctx: ComparisionOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerActionExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerActionExpression?: (ctx: TriggerActionExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.triggerActionExpressionStandalone`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTriggerActionExpressionStandalone?: (ctx: TriggerActionExpressionStandaloneContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createTriggerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTriggerStatement?: (ctx: CreateTriggerStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterTriggerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTriggerStatement?: (ctx: AlterTriggerStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropTriggerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropTriggerStatement?: (ctx: DropTriggerStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.poolAssign`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPoolAssign?: (ctx: PoolAssignContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.poolAssignList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPoolAssignList?: (ctx: PoolAssignListContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createPoolStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreatePoolStatement?: (ctx: CreatePoolStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterPoolStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterPoolStatement?: (ctx: AlterPoolStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropPoolStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropPoolStatement?: (ctx: DropPoolStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.createMappingStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateMappingStatement?: (ctx: CreateMappingStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.alterMappingStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterMappingStatement?: (ctx: AlterMappingStatementContext) => Result;
    /**
     * Visit a parse tree produced by `HiveParser.dropMappingStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropMappingStatement?: (ctx: DropMappingStatementContext) => Result;
}

