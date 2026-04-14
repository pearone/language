// Generated from ./src/hive/HiveParser.g4 by ANTLR 4.13.1

import { ErrorNode, ParseTreeListener, ParserRuleContext, TerminalNode } from "antlr4ng";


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
 * This interface defines a complete listener for a parse tree produced by
 * `HiveParser`.
 */
export class HiveParserListener implements ParseTreeListener {
    /**
     * Enter a parse tree produced by `HiveParser.program`.
     * @param ctx the parse tree
     */
    enterProgram?: (ctx: ProgramContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.program`.
     * @param ctx the parse tree
     */
    exitProgram?: (ctx: ProgramContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.statement`.
     * @param ctx the parse tree
     */
    enterStatement?: (ctx: StatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.statement`.
     * @param ctx the parse tree
     */
    exitStatement?: (ctx: StatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.explainStatement`.
     * @param ctx the parse tree
     */
    enterExplainStatement?: (ctx: ExplainStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.explainStatement`.
     * @param ctx the parse tree
     */
    exitExplainStatement?: (ctx: ExplainStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.explainOption`.
     * @param ctx the parse tree
     */
    enterExplainOption?: (ctx: ExplainOptionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.explainOption`.
     * @param ctx the parse tree
     */
    exitExplainOption?: (ctx: ExplainOptionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.vectorizationOnly`.
     * @param ctx the parse tree
     */
    enterVectorizationOnly?: (ctx: VectorizationOnlyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.vectorizationOnly`.
     * @param ctx the parse tree
     */
    exitVectorizationOnly?: (ctx: VectorizationOnlyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.vectorizatonDetail`.
     * @param ctx the parse tree
     */
    enterVectorizatonDetail?: (ctx: VectorizatonDetailContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.vectorizatonDetail`.
     * @param ctx the parse tree
     */
    exitVectorizatonDetail?: (ctx: VectorizatonDetailContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.execStatement`.
     * @param ctx the parse tree
     */
    enterExecStatement?: (ctx: ExecStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.execStatement`.
     * @param ctx the parse tree
     */
    exitExecStatement?: (ctx: ExecStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.loadStatement`.
     * @param ctx the parse tree
     */
    enterLoadStatement?: (ctx: LoadStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.loadStatement`.
     * @param ctx the parse tree
     */
    exitLoadStatement?: (ctx: LoadStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replicationClause`.
     * @param ctx the parse tree
     */
    enterReplicationClause?: (ctx: ReplicationClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replicationClause`.
     * @param ctx the parse tree
     */
    exitReplicationClause?: (ctx: ReplicationClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.exportStatement`.
     * @param ctx the parse tree
     */
    enterExportStatement?: (ctx: ExportStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.exportStatement`.
     * @param ctx the parse tree
     */
    exitExportStatement?: (ctx: ExportStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.importStatement`.
     * @param ctx the parse tree
     */
    enterImportStatement?: (ctx: ImportStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.importStatement`.
     * @param ctx the parse tree
     */
    exitImportStatement?: (ctx: ImportStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replDumpStatement`.
     * @param ctx the parse tree
     */
    enterReplDumpStatement?: (ctx: ReplDumpStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replDumpStatement`.
     * @param ctx the parse tree
     */
    exitReplDumpStatement?: (ctx: ReplDumpStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replDbPolicy`.
     * @param ctx the parse tree
     */
    enterReplDbPolicy?: (ctx: ReplDbPolicyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replDbPolicy`.
     * @param ctx the parse tree
     */
    exitReplDbPolicy?: (ctx: ReplDbPolicyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replLoadStatement`.
     * @param ctx the parse tree
     */
    enterReplLoadStatement?: (ctx: ReplLoadStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replLoadStatement`.
     * @param ctx the parse tree
     */
    exitReplLoadStatement?: (ctx: ReplLoadStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replConfigs`.
     * @param ctx the parse tree
     */
    enterReplConfigs?: (ctx: ReplConfigsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replConfigs`.
     * @param ctx the parse tree
     */
    exitReplConfigs?: (ctx: ReplConfigsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replConfigsList`.
     * @param ctx the parse tree
     */
    enterReplConfigsList?: (ctx: ReplConfigsListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replConfigsList`.
     * @param ctx the parse tree
     */
    exitReplConfigsList?: (ctx: ReplConfigsListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replTableLevelPolicy`.
     * @param ctx the parse tree
     */
    enterReplTableLevelPolicy?: (ctx: ReplTableLevelPolicyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replTableLevelPolicy`.
     * @param ctx the parse tree
     */
    exitReplTableLevelPolicy?: (ctx: ReplTableLevelPolicyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replStatusStatement`.
     * @param ctx the parse tree
     */
    enterReplStatusStatement?: (ctx: ReplStatusStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replStatusStatement`.
     * @param ctx the parse tree
     */
    exitReplStatusStatement?: (ctx: ReplStatusStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.ddlStatement`.
     * @param ctx the parse tree
     */
    enterDdlStatement?: (ctx: DdlStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.ddlStatement`.
     * @param ctx the parse tree
     */
    exitDdlStatement?: (ctx: DdlStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.ifExists`.
     * @param ctx the parse tree
     */
    enterIfExists?: (ctx: IfExistsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.ifExists`.
     * @param ctx the parse tree
     */
    exitIfExists?: (ctx: IfExistsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.restrictOrCascade`.
     * @param ctx the parse tree
     */
    enterRestrictOrCascade?: (ctx: RestrictOrCascadeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.restrictOrCascade`.
     * @param ctx the parse tree
     */
    exitRestrictOrCascade?: (ctx: RestrictOrCascadeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.ifNotExists`.
     * @param ctx the parse tree
     */
    enterIfNotExists?: (ctx: IfNotExistsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.ifNotExists`.
     * @param ctx the parse tree
     */
    exitIfNotExists?: (ctx: IfNotExistsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.force`.
     * @param ctx the parse tree
     */
    enterForce?: (ctx: ForceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.force`.
     * @param ctx the parse tree
     */
    exitForce?: (ctx: ForceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rewriteEnabled`.
     * @param ctx the parse tree
     */
    enterRewriteEnabled?: (ctx: RewriteEnabledContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rewriteEnabled`.
     * @param ctx the parse tree
     */
    exitRewriteEnabled?: (ctx: RewriteEnabledContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rewriteDisabled`.
     * @param ctx the parse tree
     */
    enterRewriteDisabled?: (ctx: RewriteDisabledContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rewriteDisabled`.
     * @param ctx the parse tree
     */
    exitRewriteDisabled?: (ctx: RewriteDisabledContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.storedAsDirs`.
     * @param ctx the parse tree
     */
    enterStoredAsDirs?: (ctx: StoredAsDirsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.storedAsDirs`.
     * @param ctx the parse tree
     */
    exitStoredAsDirs?: (ctx: StoredAsDirsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.orReplace`.
     * @param ctx the parse tree
     */
    enterOrReplace?: (ctx: OrReplaceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.orReplace`.
     * @param ctx the parse tree
     */
    exitOrReplace?: (ctx: OrReplaceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createDatabaseStatement`.
     * @param ctx the parse tree
     */
    enterCreateDatabaseStatement?: (ctx: CreateDatabaseStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createDatabaseStatement`.
     * @param ctx the parse tree
     */
    exitCreateDatabaseStatement?: (ctx: CreateDatabaseStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dbLocation`.
     * @param ctx the parse tree
     */
    enterDbLocation?: (ctx: DbLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dbLocation`.
     * @param ctx the parse tree
     */
    exitDbLocation?: (ctx: DbLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dbManagedLocation`.
     * @param ctx the parse tree
     */
    enterDbManagedLocation?: (ctx: DbManagedLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dbManagedLocation`.
     * @param ctx the parse tree
     */
    exitDbManagedLocation?: (ctx: DbManagedLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dbProperties`.
     * @param ctx the parse tree
     */
    enterDbProperties?: (ctx: DbPropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dbProperties`.
     * @param ctx the parse tree
     */
    exitDbProperties?: (ctx: DbPropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dbPropertiesList`.
     * @param ctx the parse tree
     */
    enterDbPropertiesList?: (ctx: DbPropertiesListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dbPropertiesList`.
     * @param ctx the parse tree
     */
    exitDbPropertiesList?: (ctx: DbPropertiesListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dbConnectorName`.
     * @param ctx the parse tree
     */
    enterDbConnectorName?: (ctx: DbConnectorNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dbConnectorName`.
     * @param ctx the parse tree
     */
    exitDbConnectorName?: (ctx: DbConnectorNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.switchDatabaseStatement`.
     * @param ctx the parse tree
     */
    enterSwitchDatabaseStatement?: (ctx: SwitchDatabaseStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.switchDatabaseStatement`.
     * @param ctx the parse tree
     */
    exitSwitchDatabaseStatement?: (ctx: SwitchDatabaseStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropDatabaseStatement`.
     * @param ctx the parse tree
     */
    enterDropDatabaseStatement?: (ctx: DropDatabaseStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropDatabaseStatement`.
     * @param ctx the parse tree
     */
    exitDropDatabaseStatement?: (ctx: DropDatabaseStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.databaseComment`.
     * @param ctx the parse tree
     */
    enterDatabaseComment?: (ctx: DatabaseCommentContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.databaseComment`.
     * @param ctx the parse tree
     */
    exitDatabaseComment?: (ctx: DatabaseCommentContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.truncateTableStatement`.
     * @param ctx the parse tree
     */
    enterTruncateTableStatement?: (ctx: TruncateTableStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.truncateTableStatement`.
     * @param ctx the parse tree
     */
    exitTruncateTableStatement?: (ctx: TruncateTableStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropTableStatement`.
     * @param ctx the parse tree
     */
    enterDropTableStatement?: (ctx: DropTableStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropTableStatement`.
     * @param ctx the parse tree
     */
    exitDropTableStatement?: (ctx: DropTableStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.inputFileFormat`.
     * @param ctx the parse tree
     */
    enterInputFileFormat?: (ctx: InputFileFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.inputFileFormat`.
     * @param ctx the parse tree
     */
    exitInputFileFormat?: (ctx: InputFileFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tabTypeExpr`.
     * @param ctx the parse tree
     */
    enterTabTypeExpr?: (ctx: TabTypeExprContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tabTypeExpr`.
     * @param ctx the parse tree
     */
    exitTabTypeExpr?: (ctx: TabTypeExprContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partTypeExpr`.
     * @param ctx the parse tree
     */
    enterPartTypeExpr?: (ctx: PartTypeExprContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partTypeExpr`.
     * @param ctx the parse tree
     */
    exitPartTypeExpr?: (ctx: PartTypeExprContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tabPartColTypeExpr`.
     * @param ctx the parse tree
     */
    enterTabPartColTypeExpr?: (ctx: TabPartColTypeExprContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tabPartColTypeExpr`.
     * @param ctx the parse tree
     */
    exitTabPartColTypeExpr?: (ctx: TabPartColTypeExprContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.descStatement`.
     * @param ctx the parse tree
     */
    enterDescStatement?: (ctx: DescStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.descStatement`.
     * @param ctx the parse tree
     */
    exitDescStatement?: (ctx: DescStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.analyzeStatement`.
     * @param ctx the parse tree
     */
    enterAnalyzeStatement?: (ctx: AnalyzeStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.analyzeStatement`.
     * @param ctx the parse tree
     */
    exitAnalyzeStatement?: (ctx: AnalyzeStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.from_in`.
     * @param ctx the parse tree
     */
    enterFrom_in?: (ctx: From_inContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.from_in`.
     * @param ctx the parse tree
     */
    exitFrom_in?: (ctx: From_inContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.db_schema`.
     * @param ctx the parse tree
     */
    enterDb_schema?: (ctx: Db_schemaContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.db_schema`.
     * @param ctx the parse tree
     */
    exitDb_schema?: (ctx: Db_schemaContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowStatement?: (ctx: ShowStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowStatement?: (ctx: ShowStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showTablesFilterExpr`.
     * @param ctx the parse tree
     */
    enterShowTablesFilterExpr?: (ctx: ShowTablesFilterExprContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showTablesFilterExpr`.
     * @param ctx the parse tree
     */
    exitShowTablesFilterExpr?: (ctx: ShowTablesFilterExprContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.lockStatement`.
     * @param ctx the parse tree
     */
    enterLockStatement?: (ctx: LockStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.lockStatement`.
     * @param ctx the parse tree
     */
    exitLockStatement?: (ctx: LockStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.lockDatabase`.
     * @param ctx the parse tree
     */
    enterLockDatabase?: (ctx: LockDatabaseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.lockDatabase`.
     * @param ctx the parse tree
     */
    exitLockDatabase?: (ctx: LockDatabaseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.lockMode`.
     * @param ctx the parse tree
     */
    enterLockMode?: (ctx: LockModeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.lockMode`.
     * @param ctx the parse tree
     */
    exitLockMode?: (ctx: LockModeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.unlockStatement`.
     * @param ctx the parse tree
     */
    enterUnlockStatement?: (ctx: UnlockStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.unlockStatement`.
     * @param ctx the parse tree
     */
    exitUnlockStatement?: (ctx: UnlockStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.unlockDatabase`.
     * @param ctx the parse tree
     */
    enterUnlockDatabase?: (ctx: UnlockDatabaseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.unlockDatabase`.
     * @param ctx the parse tree
     */
    exitUnlockDatabase?: (ctx: UnlockDatabaseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createRoleStatement`.
     * @param ctx the parse tree
     */
    enterCreateRoleStatement?: (ctx: CreateRoleStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createRoleStatement`.
     * @param ctx the parse tree
     */
    exitCreateRoleStatement?: (ctx: CreateRoleStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropRoleStatement`.
     * @param ctx the parse tree
     */
    enterDropRoleStatement?: (ctx: DropRoleStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropRoleStatement`.
     * @param ctx the parse tree
     */
    exitDropRoleStatement?: (ctx: DropRoleStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.grantPrivileges`.
     * @param ctx the parse tree
     */
    enterGrantPrivileges?: (ctx: GrantPrivilegesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.grantPrivileges`.
     * @param ctx the parse tree
     */
    exitGrantPrivileges?: (ctx: GrantPrivilegesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.revokePrivileges`.
     * @param ctx the parse tree
     */
    enterRevokePrivileges?: (ctx: RevokePrivilegesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.revokePrivileges`.
     * @param ctx the parse tree
     */
    exitRevokePrivileges?: (ctx: RevokePrivilegesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.grantRole`.
     * @param ctx the parse tree
     */
    enterGrantRole?: (ctx: GrantRoleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.grantRole`.
     * @param ctx the parse tree
     */
    exitGrantRole?: (ctx: GrantRoleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.revokeRole`.
     * @param ctx the parse tree
     */
    enterRevokeRole?: (ctx: RevokeRoleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.revokeRole`.
     * @param ctx the parse tree
     */
    exitRevokeRole?: (ctx: RevokeRoleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showRoleGrants`.
     * @param ctx the parse tree
     */
    enterShowRoleGrants?: (ctx: ShowRoleGrantsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showRoleGrants`.
     * @param ctx the parse tree
     */
    exitShowRoleGrants?: (ctx: ShowRoleGrantsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showRoles`.
     * @param ctx the parse tree
     */
    enterShowRoles?: (ctx: ShowRolesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showRoles`.
     * @param ctx the parse tree
     */
    exitShowRoles?: (ctx: ShowRolesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showCurrentRole`.
     * @param ctx the parse tree
     */
    enterShowCurrentRole?: (ctx: ShowCurrentRoleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showCurrentRole`.
     * @param ctx the parse tree
     */
    exitShowCurrentRole?: (ctx: ShowCurrentRoleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.setRole`.
     * @param ctx the parse tree
     */
    enterSetRole?: (ctx: SetRoleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.setRole`.
     * @param ctx the parse tree
     */
    exitSetRole?: (ctx: SetRoleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showGrants`.
     * @param ctx the parse tree
     */
    enterShowGrants?: (ctx: ShowGrantsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showGrants`.
     * @param ctx the parse tree
     */
    exitShowGrants?: (ctx: ShowGrantsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showRolePrincipals`.
     * @param ctx the parse tree
     */
    enterShowRolePrincipals?: (ctx: ShowRolePrincipalsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showRolePrincipals`.
     * @param ctx the parse tree
     */
    exitShowRolePrincipals?: (ctx: ShowRolePrincipalsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privilegeIncludeColObject`.
     * @param ctx the parse tree
     */
    enterPrivilegeIncludeColObject?: (ctx: PrivilegeIncludeColObjectContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privilegeIncludeColObject`.
     * @param ctx the parse tree
     */
    exitPrivilegeIncludeColObject?: (ctx: PrivilegeIncludeColObjectContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privilegeObject`.
     * @param ctx the parse tree
     */
    enterPrivilegeObject?: (ctx: PrivilegeObjectContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privilegeObject`.
     * @param ctx the parse tree
     */
    exitPrivilegeObject?: (ctx: PrivilegeObjectContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privObject`.
     * @param ctx the parse tree
     */
    enterPrivObject?: (ctx: PrivObjectContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privObject`.
     * @param ctx the parse tree
     */
    exitPrivObject?: (ctx: PrivObjectContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privObjectCols`.
     * @param ctx the parse tree
     */
    enterPrivObjectCols?: (ctx: PrivObjectColsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privObjectCols`.
     * @param ctx the parse tree
     */
    exitPrivObjectCols?: (ctx: PrivObjectColsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privilegeList`.
     * @param ctx the parse tree
     */
    enterPrivilegeList?: (ctx: PrivilegeListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privilegeList`.
     * @param ctx the parse tree
     */
    exitPrivilegeList?: (ctx: PrivilegeListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privlegeDef`.
     * @param ctx the parse tree
     */
    enterPrivlegeDef?: (ctx: PrivlegeDefContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privlegeDef`.
     * @param ctx the parse tree
     */
    exitPrivlegeDef?: (ctx: PrivlegeDefContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.privilegeType`.
     * @param ctx the parse tree
     */
    enterPrivilegeType?: (ctx: PrivilegeTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.privilegeType`.
     * @param ctx the parse tree
     */
    exitPrivilegeType?: (ctx: PrivilegeTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.principalSpecification`.
     * @param ctx the parse tree
     */
    enterPrincipalSpecification?: (ctx: PrincipalSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.principalSpecification`.
     * @param ctx the parse tree
     */
    exitPrincipalSpecification?: (ctx: PrincipalSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.principalName`.
     * @param ctx the parse tree
     */
    enterPrincipalName?: (ctx: PrincipalNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.principalName`.
     * @param ctx the parse tree
     */
    exitPrincipalName?: (ctx: PrincipalNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.withGrantOption`.
     * @param ctx the parse tree
     */
    enterWithGrantOption?: (ctx: WithGrantOptionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.withGrantOption`.
     * @param ctx the parse tree
     */
    exitWithGrantOption?: (ctx: WithGrantOptionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.grantOptionFor`.
     * @param ctx the parse tree
     */
    enterGrantOptionFor?: (ctx: GrantOptionForContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.grantOptionFor`.
     * @param ctx the parse tree
     */
    exitGrantOptionFor?: (ctx: GrantOptionForContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.adminOptionFor`.
     * @param ctx the parse tree
     */
    enterAdminOptionFor?: (ctx: AdminOptionForContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.adminOptionFor`.
     * @param ctx the parse tree
     */
    exitAdminOptionFor?: (ctx: AdminOptionForContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.withAdminOption`.
     * @param ctx the parse tree
     */
    enterWithAdminOption?: (ctx: WithAdminOptionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.withAdminOption`.
     * @param ctx the parse tree
     */
    exitWithAdminOption?: (ctx: WithAdminOptionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.metastoreCheck`.
     * @param ctx the parse tree
     */
    enterMetastoreCheck?: (ctx: MetastoreCheckContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.metastoreCheck`.
     * @param ctx the parse tree
     */
    exitMetastoreCheck?: (ctx: MetastoreCheckContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.resourceList`.
     * @param ctx the parse tree
     */
    enterResourceList?: (ctx: ResourceListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.resourceList`.
     * @param ctx the parse tree
     */
    exitResourceList?: (ctx: ResourceListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.resource`.
     * @param ctx the parse tree
     */
    enterResource?: (ctx: ResourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.resource`.
     * @param ctx the parse tree
     */
    exitResource?: (ctx: ResourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.resourceType`.
     * @param ctx the parse tree
     */
    enterResourceType?: (ctx: ResourceTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.resourceType`.
     * @param ctx the parse tree
     */
    exitResourceType?: (ctx: ResourceTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createFunctionStatement`.
     * @param ctx the parse tree
     */
    enterCreateFunctionStatement?: (ctx: CreateFunctionStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createFunctionStatement`.
     * @param ctx the parse tree
     */
    exitCreateFunctionStatement?: (ctx: CreateFunctionStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropFunctionStatement`.
     * @param ctx the parse tree
     */
    enterDropFunctionStatement?: (ctx: DropFunctionStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropFunctionStatement`.
     * @param ctx the parse tree
     */
    exitDropFunctionStatement?: (ctx: DropFunctionStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.reloadFunctionsStatement`.
     * @param ctx the parse tree
     */
    enterReloadFunctionsStatement?: (ctx: ReloadFunctionsStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.reloadFunctionsStatement`.
     * @param ctx the parse tree
     */
    exitReloadFunctionsStatement?: (ctx: ReloadFunctionsStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createMacroStatement`.
     * @param ctx the parse tree
     */
    enterCreateMacroStatement?: (ctx: CreateMacroStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createMacroStatement`.
     * @param ctx the parse tree
     */
    exitCreateMacroStatement?: (ctx: CreateMacroStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropMacroStatement`.
     * @param ctx the parse tree
     */
    enterDropMacroStatement?: (ctx: DropMacroStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropMacroStatement`.
     * @param ctx the parse tree
     */
    exitDropMacroStatement?: (ctx: DropMacroStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createViewStatement`.
     * @param ctx the parse tree
     */
    enterCreateViewStatement?: (ctx: CreateViewStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createViewStatement`.
     * @param ctx the parse tree
     */
    exitCreateViewStatement?: (ctx: CreateViewStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewPartition`.
     * @param ctx the parse tree
     */
    enterViewPartition?: (ctx: ViewPartitionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewPartition`.
     * @param ctx the parse tree
     */
    exitViewPartition?: (ctx: ViewPartitionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewOrganization`.
     * @param ctx the parse tree
     */
    enterViewOrganization?: (ctx: ViewOrganizationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewOrganization`.
     * @param ctx the parse tree
     */
    exitViewOrganization?: (ctx: ViewOrganizationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewClusterSpec`.
     * @param ctx the parse tree
     */
    enterViewClusterSpec?: (ctx: ViewClusterSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewClusterSpec`.
     * @param ctx the parse tree
     */
    exitViewClusterSpec?: (ctx: ViewClusterSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewComplexSpec`.
     * @param ctx the parse tree
     */
    enterViewComplexSpec?: (ctx: ViewComplexSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewComplexSpec`.
     * @param ctx the parse tree
     */
    exitViewComplexSpec?: (ctx: ViewComplexSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewDistSpec`.
     * @param ctx the parse tree
     */
    enterViewDistSpec?: (ctx: ViewDistSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewDistSpec`.
     * @param ctx the parse tree
     */
    exitViewDistSpec?: (ctx: ViewDistSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewSortSpec`.
     * @param ctx the parse tree
     */
    enterViewSortSpec?: (ctx: ViewSortSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewSortSpec`.
     * @param ctx the parse tree
     */
    exitViewSortSpec?: (ctx: ViewSortSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropViewStatement`.
     * @param ctx the parse tree
     */
    enterDropViewStatement?: (ctx: DropViewStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropViewStatement`.
     * @param ctx the parse tree
     */
    exitDropViewStatement?: (ctx: DropViewStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createMaterializedViewStatement`.
     * @param ctx the parse tree
     */
    enterCreateMaterializedViewStatement?: (ctx: CreateMaterializedViewStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createMaterializedViewStatement`.
     * @param ctx the parse tree
     */
    exitCreateMaterializedViewStatement?: (ctx: CreateMaterializedViewStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropMaterializedViewStatement`.
     * @param ctx the parse tree
     */
    enterDropMaterializedViewStatement?: (ctx: DropMaterializedViewStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropMaterializedViewStatement`.
     * @param ctx the parse tree
     */
    exitDropMaterializedViewStatement?: (ctx: DropMaterializedViewStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createScheduledQueryStatement`.
     * @param ctx the parse tree
     */
    enterCreateScheduledQueryStatement?: (ctx: CreateScheduledQueryStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createScheduledQueryStatement`.
     * @param ctx the parse tree
     */
    exitCreateScheduledQueryStatement?: (ctx: CreateScheduledQueryStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropScheduledQueryStatement`.
     * @param ctx the parse tree
     */
    enterDropScheduledQueryStatement?: (ctx: DropScheduledQueryStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropScheduledQueryStatement`.
     * @param ctx the parse tree
     */
    exitDropScheduledQueryStatement?: (ctx: DropScheduledQueryStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterScheduledQueryStatement`.
     * @param ctx the parse tree
     */
    enterAlterScheduledQueryStatement?: (ctx: AlterScheduledQueryStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterScheduledQueryStatement`.
     * @param ctx the parse tree
     */
    exitAlterScheduledQueryStatement?: (ctx: AlterScheduledQueryStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterScheduledQueryChange`.
     * @param ctx the parse tree
     */
    enterAlterScheduledQueryChange?: (ctx: AlterScheduledQueryChangeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterScheduledQueryChange`.
     * @param ctx the parse tree
     */
    exitAlterScheduledQueryChange?: (ctx: AlterScheduledQueryChangeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.scheduleSpec`.
     * @param ctx the parse tree
     */
    enterScheduleSpec?: (ctx: ScheduleSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.scheduleSpec`.
     * @param ctx the parse tree
     */
    exitScheduleSpec?: (ctx: ScheduleSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.executedAsSpec`.
     * @param ctx the parse tree
     */
    enterExecutedAsSpec?: (ctx: ExecutedAsSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.executedAsSpec`.
     * @param ctx the parse tree
     */
    exitExecutedAsSpec?: (ctx: ExecutedAsSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.definedAsSpec`.
     * @param ctx the parse tree
     */
    enterDefinedAsSpec?: (ctx: DefinedAsSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.definedAsSpec`.
     * @param ctx the parse tree
     */
    exitDefinedAsSpec?: (ctx: DefinedAsSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showFunctionIdentifier`.
     * @param ctx the parse tree
     */
    enterShowFunctionIdentifier?: (ctx: ShowFunctionIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showFunctionIdentifier`.
     * @param ctx the parse tree
     */
    exitShowFunctionIdentifier?: (ctx: ShowFunctionIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.showStmtIdentifier`.
     * @param ctx the parse tree
     */
    enterShowStmtIdentifier?: (ctx: ShowStmtIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.showStmtIdentifier`.
     * @param ctx the parse tree
     */
    exitShowStmtIdentifier?: (ctx: ShowStmtIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableComment`.
     * @param ctx the parse tree
     */
    enterTableComment?: (ctx: TableCommentContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableComment`.
     * @param ctx the parse tree
     */
    exitTableComment?: (ctx: TableCommentContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createTablePartitionSpec`.
     * @param ctx the parse tree
     */
    enterCreateTablePartitionSpec?: (ctx: CreateTablePartitionSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createTablePartitionSpec`.
     * @param ctx the parse tree
     */
    exitCreateTablePartitionSpec?: (ctx: CreateTablePartitionSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createTablePartitionColumnTypeSpec`.
     * @param ctx the parse tree
     */
    enterCreateTablePartitionColumnTypeSpec?: (ctx: CreateTablePartitionColumnTypeSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createTablePartitionColumnTypeSpec`.
     * @param ctx the parse tree
     */
    exitCreateTablePartitionColumnTypeSpec?: (ctx: CreateTablePartitionColumnTypeSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createTablePartitionColumnSpec`.
     * @param ctx the parse tree
     */
    enterCreateTablePartitionColumnSpec?: (ctx: CreateTablePartitionColumnSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createTablePartitionColumnSpec`.
     * @param ctx the parse tree
     */
    exitCreateTablePartitionColumnSpec?: (ctx: CreateTablePartitionColumnSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionTransformSpec`.
     * @param ctx the parse tree
     */
    enterPartitionTransformSpec?: (ctx: PartitionTransformSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionTransformSpec`.
     * @param ctx the parse tree
     */
    exitPartitionTransformSpec?: (ctx: PartitionTransformSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameTransformConstraint`.
     * @param ctx the parse tree
     */
    enterColumnNameTransformConstraint?: (ctx: ColumnNameTransformConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameTransformConstraint`.
     * @param ctx the parse tree
     */
    exitColumnNameTransformConstraint?: (ctx: ColumnNameTransformConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionTransformType`.
     * @param ctx the parse tree
     */
    enterPartitionTransformType?: (ctx: PartitionTransformTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionTransformType`.
     * @param ctx the parse tree
     */
    exitPartitionTransformType?: (ctx: PartitionTransformTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableBuckets`.
     * @param ctx the parse tree
     */
    enterTableBuckets?: (ctx: TableBucketsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableBuckets`.
     * @param ctx the parse tree
     */
    exitTableBuckets?: (ctx: TableBucketsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableImplBuckets`.
     * @param ctx the parse tree
     */
    enterTableImplBuckets?: (ctx: TableImplBucketsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableImplBuckets`.
     * @param ctx the parse tree
     */
    exitTableImplBuckets?: (ctx: TableImplBucketsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableSkewed`.
     * @param ctx the parse tree
     */
    enterTableSkewed?: (ctx: TableSkewedContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableSkewed`.
     * @param ctx the parse tree
     */
    exitTableSkewed?: (ctx: TableSkewedContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rowFormat`.
     * @param ctx the parse tree
     */
    enterRowFormat?: (ctx: RowFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rowFormat`.
     * @param ctx the parse tree
     */
    exitRowFormat?: (ctx: RowFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.recordReader`.
     * @param ctx the parse tree
     */
    enterRecordReader?: (ctx: RecordReaderContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.recordReader`.
     * @param ctx the parse tree
     */
    exitRecordReader?: (ctx: RecordReaderContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.recordWriter`.
     * @param ctx the parse tree
     */
    enterRecordWriter?: (ctx: RecordWriterContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.recordWriter`.
     * @param ctx the parse tree
     */
    exitRecordWriter?: (ctx: RecordWriterContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rowFormatSerde`.
     * @param ctx the parse tree
     */
    enterRowFormatSerde?: (ctx: RowFormatSerdeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rowFormatSerde`.
     * @param ctx the parse tree
     */
    exitRowFormatSerde?: (ctx: RowFormatSerdeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rowFormatDelimited`.
     * @param ctx the parse tree
     */
    enterRowFormatDelimited?: (ctx: RowFormatDelimitedContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rowFormatDelimited`.
     * @param ctx the parse tree
     */
    exitRowFormatDelimited?: (ctx: RowFormatDelimitedContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableRowFormat`.
     * @param ctx the parse tree
     */
    enterTableRowFormat?: (ctx: TableRowFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableRowFormat`.
     * @param ctx the parse tree
     */
    exitTableRowFormat?: (ctx: TableRowFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tablePropertiesPrefixed`.
     * @param ctx the parse tree
     */
    enterTablePropertiesPrefixed?: (ctx: TablePropertiesPrefixedContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tablePropertiesPrefixed`.
     * @param ctx the parse tree
     */
    exitTablePropertiesPrefixed?: (ctx: TablePropertiesPrefixedContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableProperties`.
     * @param ctx the parse tree
     */
    enterTableProperties?: (ctx: TablePropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableProperties`.
     * @param ctx the parse tree
     */
    exitTableProperties?: (ctx: TablePropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tablePropertiesList`.
     * @param ctx the parse tree
     */
    enterTablePropertiesList?: (ctx: TablePropertiesListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tablePropertiesList`.
     * @param ctx the parse tree
     */
    exitTablePropertiesList?: (ctx: TablePropertiesListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.keyValueProperty`.
     * @param ctx the parse tree
     */
    enterKeyValueProperty?: (ctx: KeyValuePropertyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.keyValueProperty`.
     * @param ctx the parse tree
     */
    exitKeyValueProperty?: (ctx: KeyValuePropertyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.keyProperty`.
     * @param ctx the parse tree
     */
    enterKeyProperty?: (ctx: KeyPropertyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.keyProperty`.
     * @param ctx the parse tree
     */
    exitKeyProperty?: (ctx: KeyPropertyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableRowFormatFieldIdentifier`.
     * @param ctx the parse tree
     */
    enterTableRowFormatFieldIdentifier?: (ctx: TableRowFormatFieldIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableRowFormatFieldIdentifier`.
     * @param ctx the parse tree
     */
    exitTableRowFormatFieldIdentifier?: (ctx: TableRowFormatFieldIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableRowFormatCollItemsIdentifier`.
     * @param ctx the parse tree
     */
    enterTableRowFormatCollItemsIdentifier?: (ctx: TableRowFormatCollItemsIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableRowFormatCollItemsIdentifier`.
     * @param ctx the parse tree
     */
    exitTableRowFormatCollItemsIdentifier?: (ctx: TableRowFormatCollItemsIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableRowFormatMapKeysIdentifier`.
     * @param ctx the parse tree
     */
    enterTableRowFormatMapKeysIdentifier?: (ctx: TableRowFormatMapKeysIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableRowFormatMapKeysIdentifier`.
     * @param ctx the parse tree
     */
    exitTableRowFormatMapKeysIdentifier?: (ctx: TableRowFormatMapKeysIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableRowFormatLinesIdentifier`.
     * @param ctx the parse tree
     */
    enterTableRowFormatLinesIdentifier?: (ctx: TableRowFormatLinesIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableRowFormatLinesIdentifier`.
     * @param ctx the parse tree
     */
    exitTableRowFormatLinesIdentifier?: (ctx: TableRowFormatLinesIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableRowNullFormat`.
     * @param ctx the parse tree
     */
    enterTableRowNullFormat?: (ctx: TableRowNullFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableRowNullFormat`.
     * @param ctx the parse tree
     */
    exitTableRowNullFormat?: (ctx: TableRowNullFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableFileFormat`.
     * @param ctx the parse tree
     */
    enterTableFileFormat?: (ctx: TableFileFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableFileFormat`.
     * @param ctx the parse tree
     */
    exitTableFileFormat?: (ctx: TableFileFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableLocation`.
     * @param ctx the parse tree
     */
    enterTableLocation?: (ctx: TableLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableLocation`.
     * @param ctx the parse tree
     */
    exitTableLocation?: (ctx: TableLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameTypeList`.
     * @param ctx the parse tree
     */
    enterColumnNameTypeList?: (ctx: ColumnNameTypeListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameTypeList`.
     * @param ctx the parse tree
     */
    exitColumnNameTypeList?: (ctx: ColumnNameTypeListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameTypeOrConstraintList`.
     * @param ctx the parse tree
     */
    enterColumnNameTypeOrConstraintList?: (ctx: ColumnNameTypeOrConstraintListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameTypeOrConstraintList`.
     * @param ctx the parse tree
     */
    exitColumnNameTypeOrConstraintList?: (ctx: ColumnNameTypeOrConstraintListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameColonTypeList`.
     * @param ctx the parse tree
     */
    enterColumnNameColonTypeList?: (ctx: ColumnNameColonTypeListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameColonTypeList`.
     * @param ctx the parse tree
     */
    exitColumnNameColonTypeList?: (ctx: ColumnNameColonTypeListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameList`.
     * @param ctx the parse tree
     */
    enterColumnNameList?: (ctx: ColumnNameListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameList`.
     * @param ctx the parse tree
     */
    exitColumnNameList?: (ctx: ColumnNameListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnName`.
     * @param ctx the parse tree
     */
    enterColumnName?: (ctx: ColumnNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnName`.
     * @param ctx the parse tree
     */
    exitColumnName?: (ctx: ColumnNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dateVariable`.
     * @param ctx the parse tree
     */
    enterDateVariable?: (ctx: DateVariableContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dateVariable`.
     * @param ctx the parse tree
     */
    exitDateVariable?: (ctx: DateVariableContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.extColumnName`.
     * @param ctx the parse tree
     */
    enterExtColumnName?: (ctx: ExtColumnNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.extColumnName`.
     * @param ctx the parse tree
     */
    exitExtColumnName?: (ctx: ExtColumnNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameOrderList`.
     * @param ctx the parse tree
     */
    enterColumnNameOrderList?: (ctx: ColumnNameOrderListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameOrderList`.
     * @param ctx the parse tree
     */
    exitColumnNameOrderList?: (ctx: ColumnNameOrderListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnParenthesesList`.
     * @param ctx the parse tree
     */
    enterColumnParenthesesList?: (ctx: ColumnParenthesesListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnParenthesesList`.
     * @param ctx the parse tree
     */
    exitColumnParenthesesList?: (ctx: ColumnParenthesesListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.enableValidateSpecification`.
     * @param ctx the parse tree
     */
    enterEnableValidateSpecification?: (ctx: EnableValidateSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.enableValidateSpecification`.
     * @param ctx the parse tree
     */
    exitEnableValidateSpecification?: (ctx: EnableValidateSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.enableSpecification`.
     * @param ctx the parse tree
     */
    enterEnableSpecification?: (ctx: EnableSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.enableSpecification`.
     * @param ctx the parse tree
     */
    exitEnableSpecification?: (ctx: EnableSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.validateSpecification`.
     * @param ctx the parse tree
     */
    enterValidateSpecification?: (ctx: ValidateSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.validateSpecification`.
     * @param ctx the parse tree
     */
    exitValidateSpecification?: (ctx: ValidateSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.enforcedSpecification`.
     * @param ctx the parse tree
     */
    enterEnforcedSpecification?: (ctx: EnforcedSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.enforcedSpecification`.
     * @param ctx the parse tree
     */
    exitEnforcedSpecification?: (ctx: EnforcedSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.relySpecification`.
     * @param ctx the parse tree
     */
    enterRelySpecification?: (ctx: RelySpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.relySpecification`.
     * @param ctx the parse tree
     */
    exitRelySpecification?: (ctx: RelySpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createConstraint`.
     * @param ctx the parse tree
     */
    enterCreateConstraint?: (ctx: CreateConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createConstraint`.
     * @param ctx the parse tree
     */
    exitCreateConstraint?: (ctx: CreateConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterConstraintWithName`.
     * @param ctx the parse tree
     */
    enterAlterConstraintWithName?: (ctx: AlterConstraintWithNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterConstraintWithName`.
     * @param ctx the parse tree
     */
    exitAlterConstraintWithName?: (ctx: AlterConstraintWithNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableLevelConstraint`.
     * @param ctx the parse tree
     */
    enterTableLevelConstraint?: (ctx: TableLevelConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableLevelConstraint`.
     * @param ctx the parse tree
     */
    exitTableLevelConstraint?: (ctx: TableLevelConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.pkUkConstraint`.
     * @param ctx the parse tree
     */
    enterPkUkConstraint?: (ctx: PkUkConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.pkUkConstraint`.
     * @param ctx the parse tree
     */
    exitPkUkConstraint?: (ctx: PkUkConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.checkConstraint`.
     * @param ctx the parse tree
     */
    enterCheckConstraint?: (ctx: CheckConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.checkConstraint`.
     * @param ctx the parse tree
     */
    exitCheckConstraint?: (ctx: CheckConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createForeignKey`.
     * @param ctx the parse tree
     */
    enterCreateForeignKey?: (ctx: CreateForeignKeyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createForeignKey`.
     * @param ctx the parse tree
     */
    exitCreateForeignKey?: (ctx: CreateForeignKeyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterForeignKeyWithName`.
     * @param ctx the parse tree
     */
    enterAlterForeignKeyWithName?: (ctx: AlterForeignKeyWithNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterForeignKeyWithName`.
     * @param ctx the parse tree
     */
    exitAlterForeignKeyWithName?: (ctx: AlterForeignKeyWithNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedValueElement`.
     * @param ctx the parse tree
     */
    enterSkewedValueElement?: (ctx: SkewedValueElementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedValueElement`.
     * @param ctx the parse tree
     */
    exitSkewedValueElement?: (ctx: SkewedValueElementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedColumnValuePairList`.
     * @param ctx the parse tree
     */
    enterSkewedColumnValuePairList?: (ctx: SkewedColumnValuePairListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedColumnValuePairList`.
     * @param ctx the parse tree
     */
    exitSkewedColumnValuePairList?: (ctx: SkewedColumnValuePairListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedColumnValuePair`.
     * @param ctx the parse tree
     */
    enterSkewedColumnValuePair?: (ctx: SkewedColumnValuePairContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedColumnValuePair`.
     * @param ctx the parse tree
     */
    exitSkewedColumnValuePair?: (ctx: SkewedColumnValuePairContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedColumnValues`.
     * @param ctx the parse tree
     */
    enterSkewedColumnValues?: (ctx: SkewedColumnValuesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedColumnValues`.
     * @param ctx the parse tree
     */
    exitSkewedColumnValues?: (ctx: SkewedColumnValuesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedColumnValue`.
     * @param ctx the parse tree
     */
    enterSkewedColumnValue?: (ctx: SkewedColumnValueContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedColumnValue`.
     * @param ctx the parse tree
     */
    exitSkewedColumnValue?: (ctx: SkewedColumnValueContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedValueLocationElement`.
     * @param ctx the parse tree
     */
    enterSkewedValueLocationElement?: (ctx: SkewedValueLocationElementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedValueLocationElement`.
     * @param ctx the parse tree
     */
    exitSkewedValueLocationElement?: (ctx: SkewedValueLocationElementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.orderSpecification`.
     * @param ctx the parse tree
     */
    enterOrderSpecification?: (ctx: OrderSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.orderSpecification`.
     * @param ctx the parse tree
     */
    exitOrderSpecification?: (ctx: OrderSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.nullOrdering`.
     * @param ctx the parse tree
     */
    enterNullOrdering?: (ctx: NullOrderingContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.nullOrdering`.
     * @param ctx the parse tree
     */
    exitNullOrdering?: (ctx: NullOrderingContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameOrder`.
     * @param ctx the parse tree
     */
    enterColumnNameOrder?: (ctx: ColumnNameOrderContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameOrder`.
     * @param ctx the parse tree
     */
    exitColumnNameOrder?: (ctx: ColumnNameOrderContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameCommentList`.
     * @param ctx the parse tree
     */
    enterColumnNameCommentList?: (ctx: ColumnNameCommentListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameCommentList`.
     * @param ctx the parse tree
     */
    exitColumnNameCommentList?: (ctx: ColumnNameCommentListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameComment`.
     * @param ctx the parse tree
     */
    enterColumnNameComment?: (ctx: ColumnNameCommentContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameComment`.
     * @param ctx the parse tree
     */
    exitColumnNameComment?: (ctx: ColumnNameCommentContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.orderSpecificationRewrite`.
     * @param ctx the parse tree
     */
    enterOrderSpecificationRewrite?: (ctx: OrderSpecificationRewriteContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.orderSpecificationRewrite`.
     * @param ctx the parse tree
     */
    exitOrderSpecificationRewrite?: (ctx: OrderSpecificationRewriteContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnRefOrder`.
     * @param ctx the parse tree
     */
    enterColumnRefOrder?: (ctx: ColumnRefOrderContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnRefOrder`.
     * @param ctx the parse tree
     */
    exitColumnRefOrder?: (ctx: ColumnRefOrderContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameType`.
     * @param ctx the parse tree
     */
    enterColumnNameType?: (ctx: ColumnNameTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameType`.
     * @param ctx the parse tree
     */
    exitColumnNameType?: (ctx: ColumnNameTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameTypeOrConstraint`.
     * @param ctx the parse tree
     */
    enterColumnNameTypeOrConstraint?: (ctx: ColumnNameTypeOrConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameTypeOrConstraint`.
     * @param ctx the parse tree
     */
    exitColumnNameTypeOrConstraint?: (ctx: ColumnNameTypeOrConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableConstraint`.
     * @param ctx the parse tree
     */
    enterTableConstraint?: (ctx: TableConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableConstraint`.
     * @param ctx the parse tree
     */
    exitTableConstraint?: (ctx: TableConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameTypeConstraint`.
     * @param ctx the parse tree
     */
    enterColumnNameTypeConstraint?: (ctx: ColumnNameTypeConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameTypeConstraint`.
     * @param ctx the parse tree
     */
    exitColumnNameTypeConstraint?: (ctx: ColumnNameTypeConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterColumnConstraint?: (ctx: ColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitColumnConstraint?: (ctx: ColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.foreignKeyConstraint`.
     * @param ctx the parse tree
     */
    enterForeignKeyConstraint?: (ctx: ForeignKeyConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.foreignKeyConstraint`.
     * @param ctx the parse tree
     */
    exitForeignKeyConstraint?: (ctx: ForeignKeyConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.colConstraint`.
     * @param ctx the parse tree
     */
    enterColConstraint?: (ctx: ColConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.colConstraint`.
     * @param ctx the parse tree
     */
    exitColConstraint?: (ctx: ColConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterColumnConstraint`.
     * @param ctx the parse tree
     */
    enterAlterColumnConstraint?: (ctx: AlterColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterColumnConstraint`.
     * @param ctx the parse tree
     */
    exitAlterColumnConstraint?: (ctx: AlterColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterForeignKeyConstraint`.
     * @param ctx the parse tree
     */
    enterAlterForeignKeyConstraint?: (ctx: AlterForeignKeyConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterForeignKeyConstraint`.
     * @param ctx the parse tree
     */
    exitAlterForeignKeyConstraint?: (ctx: AlterForeignKeyConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterColConstraint`.
     * @param ctx the parse tree
     */
    enterAlterColConstraint?: (ctx: AlterColConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterColConstraint`.
     * @param ctx the parse tree
     */
    exitAlterColConstraint?: (ctx: AlterColConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnConstraintType`.
     * @param ctx the parse tree
     */
    enterColumnConstraintType?: (ctx: ColumnConstraintTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnConstraintType`.
     * @param ctx the parse tree
     */
    exitColumnConstraintType?: (ctx: ColumnConstraintTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.defaultVal`.
     * @param ctx the parse tree
     */
    enterDefaultVal?: (ctx: DefaultValContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.defaultVal`.
     * @param ctx the parse tree
     */
    exitDefaultVal?: (ctx: DefaultValContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableConstraintType`.
     * @param ctx the parse tree
     */
    enterTableConstraintType?: (ctx: TableConstraintTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableConstraintType`.
     * @param ctx the parse tree
     */
    exitTableConstraintType?: (ctx: TableConstraintTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.constraintOptsCreate`.
     * @param ctx the parse tree
     */
    enterConstraintOptsCreate?: (ctx: ConstraintOptsCreateContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.constraintOptsCreate`.
     * @param ctx the parse tree
     */
    exitConstraintOptsCreate?: (ctx: ConstraintOptsCreateContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.constraintOptsAlter`.
     * @param ctx the parse tree
     */
    enterConstraintOptsAlter?: (ctx: ConstraintOptsAlterContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.constraintOptsAlter`.
     * @param ctx the parse tree
     */
    exitConstraintOptsAlter?: (ctx: ConstraintOptsAlterContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnNameColonType`.
     * @param ctx the parse tree
     */
    enterColumnNameColonType?: (ctx: ColumnNameColonTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnNameColonType`.
     * @param ctx the parse tree
     */
    exitColumnNameColonType?: (ctx: ColumnNameColonTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.colType`.
     * @param ctx the parse tree
     */
    enterColType?: (ctx: ColTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.colType`.
     * @param ctx the parse tree
     */
    exitColType?: (ctx: ColTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.colTypeList`.
     * @param ctx the parse tree
     */
    enterColTypeList?: (ctx: ColTypeListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.colTypeList`.
     * @param ctx the parse tree
     */
    exitColTypeList?: (ctx: ColTypeListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.type`.
     * @param ctx the parse tree
     */
    enterType?: (ctx: TypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.type`.
     * @param ctx the parse tree
     */
    exitType?: (ctx: TypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.primitiveType`.
     * @param ctx the parse tree
     */
    enterPrimitiveType?: (ctx: PrimitiveTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.primitiveType`.
     * @param ctx the parse tree
     */
    exitPrimitiveType?: (ctx: PrimitiveTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.listType`.
     * @param ctx the parse tree
     */
    enterListType?: (ctx: ListTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.listType`.
     * @param ctx the parse tree
     */
    exitListType?: (ctx: ListTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.structType`.
     * @param ctx the parse tree
     */
    enterStructType?: (ctx: StructTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.structType`.
     * @param ctx the parse tree
     */
    exitStructType?: (ctx: StructTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.mapType`.
     * @param ctx the parse tree
     */
    enterMapType?: (ctx: MapTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.mapType`.
     * @param ctx the parse tree
     */
    exitMapType?: (ctx: MapTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.unionType`.
     * @param ctx the parse tree
     */
    enterUnionType?: (ctx: UnionTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.unionType`.
     * @param ctx the parse tree
     */
    exitUnionType?: (ctx: UnionTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.setOperator`.
     * @param ctx the parse tree
     */
    enterSetOperator?: (ctx: SetOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.setOperator`.
     * @param ctx the parse tree
     */
    exitSetOperator?: (ctx: SetOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.queryStatementExpression`.
     * @param ctx the parse tree
     */
    enterQueryStatementExpression?: (ctx: QueryStatementExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.queryStatementExpression`.
     * @param ctx the parse tree
     */
    exitQueryStatementExpression?: (ctx: QueryStatementExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.queryStatementExpressionBody`.
     * @param ctx the parse tree
     */
    enterQueryStatementExpressionBody?: (ctx: QueryStatementExpressionBodyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.queryStatementExpressionBody`.
     * @param ctx the parse tree
     */
    exitQueryStatementExpressionBody?: (ctx: QueryStatementExpressionBodyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.withClause`.
     * @param ctx the parse tree
     */
    enterWithClause?: (ctx: WithClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.withClause`.
     * @param ctx the parse tree
     */
    exitWithClause?: (ctx: WithClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.cteStatement`.
     * @param ctx the parse tree
     */
    enterCteStatement?: (ctx: CteStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.cteStatement`.
     * @param ctx the parse tree
     */
    exitCteStatement?: (ctx: CteStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.fromStatement`.
     * @param ctx the parse tree
     */
    enterFromStatement?: (ctx: FromStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.fromStatement`.
     * @param ctx the parse tree
     */
    exitFromStatement?: (ctx: FromStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.singleFromStatement`.
     * @param ctx the parse tree
     */
    enterSingleFromStatement?: (ctx: SingleFromStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.singleFromStatement`.
     * @param ctx the parse tree
     */
    exitSingleFromStatement?: (ctx: SingleFromStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.regularBody`.
     * @param ctx the parse tree
     */
    enterRegularBody?: (ctx: RegularBodyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.regularBody`.
     * @param ctx the parse tree
     */
    exitRegularBody?: (ctx: RegularBodyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.atomSelectStatement`.
     * @param ctx the parse tree
     */
    enterAtomSelectStatement?: (ctx: AtomSelectStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.atomSelectStatement`.
     * @param ctx the parse tree
     */
    exitAtomSelectStatement?: (ctx: AtomSelectStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectStatement`.
     * @param ctx the parse tree
     */
    enterSelectStatement?: (ctx: SelectStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectStatement`.
     * @param ctx the parse tree
     */
    exitSelectStatement?: (ctx: SelectStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.setOpSelectStatement`.
     * @param ctx the parse tree
     */
    enterSetOpSelectStatement?: (ctx: SetOpSelectStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.setOpSelectStatement`.
     * @param ctx the parse tree
     */
    exitSetOpSelectStatement?: (ctx: SetOpSelectStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectStatementWithCTE`.
     * @param ctx the parse tree
     */
    enterSelectStatementWithCTE?: (ctx: SelectStatementWithCTEContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectStatementWithCTE`.
     * @param ctx the parse tree
     */
    exitSelectStatementWithCTE?: (ctx: SelectStatementWithCTEContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.body`.
     * @param ctx the parse tree
     */
    enterBody?: (ctx: BodyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.body`.
     * @param ctx the parse tree
     */
    exitBody?: (ctx: BodyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.insertClause`.
     * @param ctx the parse tree
     */
    enterInsertClause?: (ctx: InsertClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.insertClause`.
     * @param ctx the parse tree
     */
    exitInsertClause?: (ctx: InsertClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.destination`.
     * @param ctx the parse tree
     */
    enterDestination?: (ctx: DestinationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.destination`.
     * @param ctx the parse tree
     */
    exitDestination?: (ctx: DestinationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.limitClause`.
     * @param ctx the parse tree
     */
    enterLimitClause?: (ctx: LimitClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.limitClause`.
     * @param ctx the parse tree
     */
    exitLimitClause?: (ctx: LimitClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.deleteStatement`.
     * @param ctx the parse tree
     */
    enterDeleteStatement?: (ctx: DeleteStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.deleteStatement`.
     * @param ctx the parse tree
     */
    exitDeleteStatement?: (ctx: DeleteStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnAssignmentClause`.
     * @param ctx the parse tree
     */
    enterColumnAssignmentClause?: (ctx: ColumnAssignmentClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnAssignmentClause`.
     * @param ctx the parse tree
     */
    exitColumnAssignmentClause?: (ctx: ColumnAssignmentClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedencePlusExpressionOrDefault`.
     * @param ctx the parse tree
     */
    enterPrecedencePlusExpressionOrDefault?: (ctx: PrecedencePlusExpressionOrDefaultContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedencePlusExpressionOrDefault`.
     * @param ctx the parse tree
     */
    exitPrecedencePlusExpressionOrDefault?: (ctx: PrecedencePlusExpressionOrDefaultContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.setColumnsClause`.
     * @param ctx the parse tree
     */
    enterSetColumnsClause?: (ctx: SetColumnsClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.setColumnsClause`.
     * @param ctx the parse tree
     */
    exitSetColumnsClause?: (ctx: SetColumnsClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.updateStatement`.
     * @param ctx the parse tree
     */
    enterUpdateStatement?: (ctx: UpdateStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.updateStatement`.
     * @param ctx the parse tree
     */
    exitUpdateStatement?: (ctx: UpdateStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.sqlTransactionStatement`.
     * @param ctx the parse tree
     */
    enterSqlTransactionStatement?: (ctx: SqlTransactionStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.sqlTransactionStatement`.
     * @param ctx the parse tree
     */
    exitSqlTransactionStatement?: (ctx: SqlTransactionStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.startTransactionStatement`.
     * @param ctx the parse tree
     */
    enterStartTransactionStatement?: (ctx: StartTransactionStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.startTransactionStatement`.
     * @param ctx the parse tree
     */
    exitStartTransactionStatement?: (ctx: StartTransactionStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.transactionMode`.
     * @param ctx the parse tree
     */
    enterTransactionMode?: (ctx: TransactionModeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.transactionMode`.
     * @param ctx the parse tree
     */
    exitTransactionMode?: (ctx: TransactionModeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.transactionAccessMode`.
     * @param ctx the parse tree
     */
    enterTransactionAccessMode?: (ctx: TransactionAccessModeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.transactionAccessMode`.
     * @param ctx the parse tree
     */
    exitTransactionAccessMode?: (ctx: TransactionAccessModeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.isolationLevel`.
     * @param ctx the parse tree
     */
    enterIsolationLevel?: (ctx: IsolationLevelContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.isolationLevel`.
     * @param ctx the parse tree
     */
    exitIsolationLevel?: (ctx: IsolationLevelContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.levelOfIsolation`.
     * @param ctx the parse tree
     */
    enterLevelOfIsolation?: (ctx: LevelOfIsolationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.levelOfIsolation`.
     * @param ctx the parse tree
     */
    exitLevelOfIsolation?: (ctx: LevelOfIsolationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.commitStatement`.
     * @param ctx the parse tree
     */
    enterCommitStatement?: (ctx: CommitStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.commitStatement`.
     * @param ctx the parse tree
     */
    exitCommitStatement?: (ctx: CommitStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rollbackStatement`.
     * @param ctx the parse tree
     */
    enterRollbackStatement?: (ctx: RollbackStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rollbackStatement`.
     * @param ctx the parse tree
     */
    exitRollbackStatement?: (ctx: RollbackStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.setAutoCommitStatement`.
     * @param ctx the parse tree
     */
    enterSetAutoCommitStatement?: (ctx: SetAutoCommitStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.setAutoCommitStatement`.
     * @param ctx the parse tree
     */
    exitSetAutoCommitStatement?: (ctx: SetAutoCommitStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.abortTransactionStatement`.
     * @param ctx the parse tree
     */
    enterAbortTransactionStatement?: (ctx: AbortTransactionStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.abortTransactionStatement`.
     * @param ctx the parse tree
     */
    exitAbortTransactionStatement?: (ctx: AbortTransactionStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.abortCompactionStatement`.
     * @param ctx the parse tree
     */
    enterAbortCompactionStatement?: (ctx: AbortCompactionStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.abortCompactionStatement`.
     * @param ctx the parse tree
     */
    exitAbortCompactionStatement?: (ctx: AbortCompactionStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.mergeStatement`.
     * @param ctx the parse tree
     */
    enterMergeStatement?: (ctx: MergeStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.mergeStatement`.
     * @param ctx the parse tree
     */
    exitMergeStatement?: (ctx: MergeStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.whenClauses`.
     * @param ctx the parse tree
     */
    enterWhenClauses?: (ctx: WhenClausesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.whenClauses`.
     * @param ctx the parse tree
     */
    exitWhenClauses?: (ctx: WhenClausesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.whenNotMatchedClause`.
     * @param ctx the parse tree
     */
    enterWhenNotMatchedClause?: (ctx: WhenNotMatchedClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.whenNotMatchedClause`.
     * @param ctx the parse tree
     */
    exitWhenNotMatchedClause?: (ctx: WhenNotMatchedClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.whenMatchedAndClause`.
     * @param ctx the parse tree
     */
    enterWhenMatchedAndClause?: (ctx: WhenMatchedAndClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.whenMatchedAndClause`.
     * @param ctx the parse tree
     */
    exitWhenMatchedAndClause?: (ctx: WhenMatchedAndClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.whenMatchedThenClause`.
     * @param ctx the parse tree
     */
    enterWhenMatchedThenClause?: (ctx: WhenMatchedThenClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.whenMatchedThenClause`.
     * @param ctx the parse tree
     */
    exitWhenMatchedThenClause?: (ctx: WhenMatchedThenClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.updateOrDelete`.
     * @param ctx the parse tree
     */
    enterUpdateOrDelete?: (ctx: UpdateOrDeleteContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.updateOrDelete`.
     * @param ctx the parse tree
     */
    exitUpdateOrDelete?: (ctx: UpdateOrDeleteContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.killQueryStatement`.
     * @param ctx the parse tree
     */
    enterKillQueryStatement?: (ctx: KillQueryStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.killQueryStatement`.
     * @param ctx the parse tree
     */
    exitKillQueryStatement?: (ctx: KillQueryStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.compactionId`.
     * @param ctx the parse tree
     */
    enterCompactionId?: (ctx: CompactionIdContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.compactionId`.
     * @param ctx the parse tree
     */
    exitCompactionId?: (ctx: CompactionIdContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.compactionPool`.
     * @param ctx the parse tree
     */
    enterCompactionPool?: (ctx: CompactionPoolContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.compactionPool`.
     * @param ctx the parse tree
     */
    exitCompactionPool?: (ctx: CompactionPoolContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.compactionType`.
     * @param ctx the parse tree
     */
    enterCompactionType?: (ctx: CompactionTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.compactionType`.
     * @param ctx the parse tree
     */
    exitCompactionType?: (ctx: CompactionTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.compactionStatus`.
     * @param ctx the parse tree
     */
    enterCompactionStatus?: (ctx: CompactionStatusContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.compactionStatus`.
     * @param ctx the parse tree
     */
    exitCompactionStatus?: (ctx: CompactionStatusContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatement`.
     * @param ctx the parse tree
     */
    enterAlterStatement?: (ctx: AlterStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatement`.
     * @param ctx the parse tree
     */
    exitAlterStatement?: (ctx: AlterStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterTableStatementSuffix`.
     * @param ctx the parse tree
     */
    enterAlterTableStatementSuffix?: (ctx: AlterTableStatementSuffixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterTableStatementSuffix`.
     * @param ctx the parse tree
     */
    exitAlterTableStatementSuffix?: (ctx: AlterTableStatementSuffixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterTblPartitionStatementSuffix`.
     * @param ctx the parse tree
     */
    enterAlterTblPartitionStatementSuffix?: (ctx: AlterTblPartitionStatementSuffixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterTblPartitionStatementSuffix`.
     * @param ctx the parse tree
     */
    exitAlterTblPartitionStatementSuffix?: (ctx: AlterTblPartitionStatementSuffixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementPartitionKeyType`.
     * @param ctx the parse tree
     */
    enterAlterStatementPartitionKeyType?: (ctx: AlterStatementPartitionKeyTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementPartitionKeyType`.
     * @param ctx the parse tree
     */
    exitAlterStatementPartitionKeyType?: (ctx: AlterStatementPartitionKeyTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterViewStatementSuffix`.
     * @param ctx the parse tree
     */
    enterAlterViewStatementSuffix?: (ctx: AlterViewStatementSuffixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterViewStatementSuffix`.
     * @param ctx the parse tree
     */
    exitAlterViewStatementSuffix?: (ctx: AlterViewStatementSuffixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterMaterializedViewStatementSuffix`.
     * @param ctx the parse tree
     */
    enterAlterMaterializedViewStatementSuffix?: (ctx: AlterMaterializedViewStatementSuffixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterMaterializedViewStatementSuffix`.
     * @param ctx the parse tree
     */
    exitAlterMaterializedViewStatementSuffix?: (ctx: AlterMaterializedViewStatementSuffixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterMaterializedViewSuffixRewrite`.
     * @param ctx the parse tree
     */
    enterAlterMaterializedViewSuffixRewrite?: (ctx: AlterMaterializedViewSuffixRewriteContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterMaterializedViewSuffixRewrite`.
     * @param ctx the parse tree
     */
    exitAlterMaterializedViewSuffixRewrite?: (ctx: AlterMaterializedViewSuffixRewriteContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterMaterializedViewSuffixRebuild`.
     * @param ctx the parse tree
     */
    enterAlterMaterializedViewSuffixRebuild?: (ctx: AlterMaterializedViewSuffixRebuildContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterMaterializedViewSuffixRebuild`.
     * @param ctx the parse tree
     */
    exitAlterMaterializedViewSuffixRebuild?: (ctx: AlterMaterializedViewSuffixRebuildContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDatabaseStatementSuffix`.
     * @param ctx the parse tree
     */
    enterAlterDatabaseStatementSuffix?: (ctx: AlterDatabaseStatementSuffixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDatabaseStatementSuffix`.
     * @param ctx the parse tree
     */
    exitAlterDatabaseStatementSuffix?: (ctx: AlterDatabaseStatementSuffixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDatabaseSuffixProperties`.
     * @param ctx the parse tree
     */
    enterAlterDatabaseSuffixProperties?: (ctx: AlterDatabaseSuffixPropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDatabaseSuffixProperties`.
     * @param ctx the parse tree
     */
    exitAlterDatabaseSuffixProperties?: (ctx: AlterDatabaseSuffixPropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDatabaseSuffixSetOwner`.
     * @param ctx the parse tree
     */
    enterAlterDatabaseSuffixSetOwner?: (ctx: AlterDatabaseSuffixSetOwnerContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDatabaseSuffixSetOwner`.
     * @param ctx the parse tree
     */
    exitAlterDatabaseSuffixSetOwner?: (ctx: AlterDatabaseSuffixSetOwnerContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDatabaseSuffixSetLocation`.
     * @param ctx the parse tree
     */
    enterAlterDatabaseSuffixSetLocation?: (ctx: AlterDatabaseSuffixSetLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDatabaseSuffixSetLocation`.
     * @param ctx the parse tree
     */
    exitAlterDatabaseSuffixSetLocation?: (ctx: AlterDatabaseSuffixSetLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDatabaseSuffixSetManagedLocation`.
     * @param ctx the parse tree
     */
    enterAlterDatabaseSuffixSetManagedLocation?: (ctx: AlterDatabaseSuffixSetManagedLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDatabaseSuffixSetManagedLocation`.
     * @param ctx the parse tree
     */
    exitAlterDatabaseSuffixSetManagedLocation?: (ctx: AlterDatabaseSuffixSetManagedLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixRename`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixRename?: (ctx: AlterStatementSuffixRenameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixRename`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixRename?: (ctx: AlterStatementSuffixRenameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixAddCol`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixAddCol?: (ctx: AlterStatementSuffixAddColContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixAddCol`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixAddCol?: (ctx: AlterStatementSuffixAddColContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixAddConstraint`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixAddConstraint?: (ctx: AlterStatementSuffixAddConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixAddConstraint`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixAddConstraint?: (ctx: AlterStatementSuffixAddConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixUpdateColumns`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixUpdateColumns?: (ctx: AlterStatementSuffixUpdateColumnsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixUpdateColumns`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixUpdateColumns?: (ctx: AlterStatementSuffixUpdateColumnsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixDropConstraint`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixDropConstraint?: (ctx: AlterStatementSuffixDropConstraintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixDropConstraint`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixDropConstraint?: (ctx: AlterStatementSuffixDropConstraintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixRenameCol`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixRenameCol?: (ctx: AlterStatementSuffixRenameColContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixRenameCol`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixRenameCol?: (ctx: AlterStatementSuffixRenameColContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixUpdateStatsCol`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixUpdateStatsCol?: (ctx: AlterStatementSuffixUpdateStatsColContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixUpdateStatsCol`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixUpdateStatsCol?: (ctx: AlterStatementSuffixUpdateStatsColContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixUpdateStats`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixUpdateStats?: (ctx: AlterStatementSuffixUpdateStatsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixUpdateStats`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixUpdateStats?: (ctx: AlterStatementSuffixUpdateStatsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementChangeColPosition`.
     * @param ctx the parse tree
     */
    enterAlterStatementChangeColPosition?: (ctx: AlterStatementChangeColPositionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementChangeColPosition`.
     * @param ctx the parse tree
     */
    exitAlterStatementChangeColPosition?: (ctx: AlterStatementChangeColPositionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixAddPartitions`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixAddPartitions?: (ctx: AlterStatementSuffixAddPartitionsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixAddPartitions`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixAddPartitions?: (ctx: AlterStatementSuffixAddPartitionsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixAddPartitionsElement`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixAddPartitionsElement?: (ctx: AlterStatementSuffixAddPartitionsElementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixAddPartitionsElement`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixAddPartitionsElement?: (ctx: AlterStatementSuffixAddPartitionsElementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixTouch`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixTouch?: (ctx: AlterStatementSuffixTouchContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixTouch`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixTouch?: (ctx: AlterStatementSuffixTouchContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixArchive`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixArchive?: (ctx: AlterStatementSuffixArchiveContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixArchive`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixArchive?: (ctx: AlterStatementSuffixArchiveContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixUnArchive`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixUnArchive?: (ctx: AlterStatementSuffixUnArchiveContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixUnArchive`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixUnArchive?: (ctx: AlterStatementSuffixUnArchiveContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionLocation`.
     * @param ctx the parse tree
     */
    enterPartitionLocation?: (ctx: PartitionLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionLocation`.
     * @param ctx the parse tree
     */
    exitPartitionLocation?: (ctx: PartitionLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixDropPartitions`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixDropPartitions?: (ctx: AlterStatementSuffixDropPartitionsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixDropPartitions`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixDropPartitions?: (ctx: AlterStatementSuffixDropPartitionsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixProperties`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixProperties?: (ctx: AlterStatementSuffixPropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixProperties`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixProperties?: (ctx: AlterStatementSuffixPropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterViewSuffixProperties`.
     * @param ctx the parse tree
     */
    enterAlterViewSuffixProperties?: (ctx: AlterViewSuffixPropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterViewSuffixProperties`.
     * @param ctx the parse tree
     */
    exitAlterViewSuffixProperties?: (ctx: AlterViewSuffixPropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixSerdeProperties`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixSerdeProperties?: (ctx: AlterStatementSuffixSerdePropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixSerdeProperties`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixSerdeProperties?: (ctx: AlterStatementSuffixSerdePropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tablePartitionPrefix`.
     * @param ctx the parse tree
     */
    enterTablePartitionPrefix?: (ctx: TablePartitionPrefixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tablePartitionPrefix`.
     * @param ctx the parse tree
     */
    exitTablePartitionPrefix?: (ctx: TablePartitionPrefixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixFileFormat`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixFileFormat?: (ctx: AlterStatementSuffixFileFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixFileFormat`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixFileFormat?: (ctx: AlterStatementSuffixFileFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixClusterbySortby`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixClusterbySortby?: (ctx: AlterStatementSuffixClusterbySortbyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixClusterbySortby`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixClusterbySortby?: (ctx: AlterStatementSuffixClusterbySortbyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterTblPartitionStatementSuffixSkewedLocation`.
     * @param ctx the parse tree
     */
    enterAlterTblPartitionStatementSuffixSkewedLocation?: (ctx: AlterTblPartitionStatementSuffixSkewedLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterTblPartitionStatementSuffixSkewedLocation`.
     * @param ctx the parse tree
     */
    exitAlterTblPartitionStatementSuffixSkewedLocation?: (ctx: AlterTblPartitionStatementSuffixSkewedLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedLocations`.
     * @param ctx the parse tree
     */
    enterSkewedLocations?: (ctx: SkewedLocationsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedLocations`.
     * @param ctx the parse tree
     */
    exitSkewedLocations?: (ctx: SkewedLocationsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedLocationsList`.
     * @param ctx the parse tree
     */
    enterSkewedLocationsList?: (ctx: SkewedLocationsListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedLocationsList`.
     * @param ctx the parse tree
     */
    exitSkewedLocationsList?: (ctx: SkewedLocationsListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.skewedLocationMap`.
     * @param ctx the parse tree
     */
    enterSkewedLocationMap?: (ctx: SkewedLocationMapContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.skewedLocationMap`.
     * @param ctx the parse tree
     */
    exitSkewedLocationMap?: (ctx: SkewedLocationMapContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixLocation`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixLocation?: (ctx: AlterStatementSuffixLocationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixLocation`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixLocation?: (ctx: AlterStatementSuffixLocationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixSkewedby`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixSkewedby?: (ctx: AlterStatementSuffixSkewedbyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixSkewedby`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixSkewedby?: (ctx: AlterStatementSuffixSkewedbyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixExchangePartition`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixExchangePartition?: (ctx: AlterStatementSuffixExchangePartitionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixExchangePartition`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixExchangePartition?: (ctx: AlterStatementSuffixExchangePartitionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixRenamePart`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixRenamePart?: (ctx: AlterStatementSuffixRenamePartContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixRenamePart`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixRenamePart?: (ctx: AlterStatementSuffixRenamePartContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixStatsPart`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixStatsPart?: (ctx: AlterStatementSuffixStatsPartContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixStatsPart`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixStatsPart?: (ctx: AlterStatementSuffixStatsPartContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixMergeFiles`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixMergeFiles?: (ctx: AlterStatementSuffixMergeFilesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixMergeFiles`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixMergeFiles?: (ctx: AlterStatementSuffixMergeFilesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixBucketNum`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixBucketNum?: (ctx: AlterStatementSuffixBucketNumContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixBucketNum`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixBucketNum?: (ctx: AlterStatementSuffixBucketNumContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.blocking`.
     * @param ctx the parse tree
     */
    enterBlocking?: (ctx: BlockingContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.blocking`.
     * @param ctx the parse tree
     */
    exitBlocking?: (ctx: BlockingContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.compactPool`.
     * @param ctx the parse tree
     */
    enterCompactPool?: (ctx: CompactPoolContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.compactPool`.
     * @param ctx the parse tree
     */
    exitCompactPool?: (ctx: CompactPoolContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixCompact`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixCompact?: (ctx: AlterStatementSuffixCompactContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixCompact`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixCompact?: (ctx: AlterStatementSuffixCompactContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixSetOwner`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixSetOwner?: (ctx: AlterStatementSuffixSetOwnerContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixSetOwner`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixSetOwner?: (ctx: AlterStatementSuffixSetOwnerContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixSetPartSpec`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixSetPartSpec?: (ctx: AlterStatementSuffixSetPartSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixSetPartSpec`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixSetPartSpec?: (ctx: AlterStatementSuffixSetPartSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterStatementSuffixExecute`.
     * @param ctx the parse tree
     */
    enterAlterStatementSuffixExecute?: (ctx: AlterStatementSuffixExecuteContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterStatementSuffixExecute`.
     * @param ctx the parse tree
     */
    exitAlterStatementSuffixExecute?: (ctx: AlterStatementSuffixExecuteContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.fileFormat`.
     * @param ctx the parse tree
     */
    enterFileFormat?: (ctx: FileFormatContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.fileFormat`.
     * @param ctx the parse tree
     */
    exitFileFormat?: (ctx: FileFormatContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDataConnectorStatementSuffix`.
     * @param ctx the parse tree
     */
    enterAlterDataConnectorStatementSuffix?: (ctx: AlterDataConnectorStatementSuffixContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDataConnectorStatementSuffix`.
     * @param ctx the parse tree
     */
    exitAlterDataConnectorStatementSuffix?: (ctx: AlterDataConnectorStatementSuffixContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDataConnectorSuffixProperties`.
     * @param ctx the parse tree
     */
    enterAlterDataConnectorSuffixProperties?: (ctx: AlterDataConnectorSuffixPropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDataConnectorSuffixProperties`.
     * @param ctx the parse tree
     */
    exitAlterDataConnectorSuffixProperties?: (ctx: AlterDataConnectorSuffixPropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDataConnectorSuffixSetOwner`.
     * @param ctx the parse tree
     */
    enterAlterDataConnectorSuffixSetOwner?: (ctx: AlterDataConnectorSuffixSetOwnerContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDataConnectorSuffixSetOwner`.
     * @param ctx the parse tree
     */
    exitAlterDataConnectorSuffixSetOwner?: (ctx: AlterDataConnectorSuffixSetOwnerContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterDataConnectorSuffixSetUrl`.
     * @param ctx the parse tree
     */
    enterAlterDataConnectorSuffixSetUrl?: (ctx: AlterDataConnectorSuffixSetUrlContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterDataConnectorSuffixSetUrl`.
     * @param ctx the parse tree
     */
    exitAlterDataConnectorSuffixSetUrl?: (ctx: AlterDataConnectorSuffixSetUrlContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.likeTableOrFile`.
     * @param ctx the parse tree
     */
    enterLikeTableOrFile?: (ctx: LikeTableOrFileContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.likeTableOrFile`.
     * @param ctx the parse tree
     */
    exitLikeTableOrFile?: (ctx: LikeTableOrFileContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createTableStatement`.
     * @param ctx the parse tree
     */
    enterCreateTableStatement?: (ctx: CreateTableStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createTableStatement`.
     * @param ctx the parse tree
     */
    exitCreateTableStatement?: (ctx: CreateTableStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createDataConnectorStatement`.
     * @param ctx the parse tree
     */
    enterCreateDataConnectorStatement?: (ctx: CreateDataConnectorStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createDataConnectorStatement`.
     * @param ctx the parse tree
     */
    exitCreateDataConnectorStatement?: (ctx: CreateDataConnectorStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dataConnectorComment`.
     * @param ctx the parse tree
     */
    enterDataConnectorComment?: (ctx: DataConnectorCommentContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dataConnectorComment`.
     * @param ctx the parse tree
     */
    exitDataConnectorComment?: (ctx: DataConnectorCommentContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dataConnectorUrl`.
     * @param ctx the parse tree
     */
    enterDataConnectorUrl?: (ctx: DataConnectorUrlContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dataConnectorUrl`.
     * @param ctx the parse tree
     */
    exitDataConnectorUrl?: (ctx: DataConnectorUrlContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dataConnectorType`.
     * @param ctx the parse tree
     */
    enterDataConnectorType?: (ctx: DataConnectorTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dataConnectorType`.
     * @param ctx the parse tree
     */
    exitDataConnectorType?: (ctx: DataConnectorTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dcProperties`.
     * @param ctx the parse tree
     */
    enterDcProperties?: (ctx: DcPropertiesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dcProperties`.
     * @param ctx the parse tree
     */
    exitDcProperties?: (ctx: DcPropertiesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropDataConnectorStatement`.
     * @param ctx the parse tree
     */
    enterDropDataConnectorStatement?: (ctx: DropDataConnectorStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropDataConnectorStatement`.
     * @param ctx the parse tree
     */
    exitDropDataConnectorStatement?: (ctx: DropDataConnectorStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableAllColumns`.
     * @param ctx the parse tree
     */
    enterTableAllColumns?: (ctx: TableAllColumnsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableAllColumns`.
     * @param ctx the parse tree
     */
    exitTableAllColumns?: (ctx: TableAllColumnsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableOrColumn`.
     * @param ctx the parse tree
     */
    enterTableOrColumn?: (ctx: TableOrColumnContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableOrColumn`.
     * @param ctx the parse tree
     */
    exitTableOrColumn?: (ctx: TableOrColumnContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.defaultValue`.
     * @param ctx the parse tree
     */
    enterDefaultValue?: (ctx: DefaultValueContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.defaultValue`.
     * @param ctx the parse tree
     */
    exitDefaultValue?: (ctx: DefaultValueContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressionList`.
     * @param ctx the parse tree
     */
    enterExpressionList?: (ctx: ExpressionListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressionList`.
     * @param ctx the parse tree
     */
    exitExpressionList?: (ctx: ExpressionListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.aliasList`.
     * @param ctx the parse tree
     */
    enterAliasList?: (ctx: AliasListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.aliasList`.
     * @param ctx the parse tree
     */
    exitAliasList?: (ctx: AliasListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.fromClause`.
     * @param ctx the parse tree
     */
    enterFromClause?: (ctx: FromClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.fromClause`.
     * @param ctx the parse tree
     */
    exitFromClause?: (ctx: FromClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.fromSource`.
     * @param ctx the parse tree
     */
    enterFromSource?: (ctx: FromSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.fromSource`.
     * @param ctx the parse tree
     */
    exitFromSource?: (ctx: FromSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.atomjoinSource`.
     * @param ctx the parse tree
     */
    enterAtomjoinSource?: (ctx: AtomjoinSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.atomjoinSource`.
     * @param ctx the parse tree
     */
    exitAtomjoinSource?: (ctx: AtomjoinSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.joinSource`.
     * @param ctx the parse tree
     */
    enterJoinSource?: (ctx: JoinSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.joinSource`.
     * @param ctx the parse tree
     */
    exitJoinSource?: (ctx: JoinSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.joinSourcePart`.
     * @param ctx the parse tree
     */
    enterJoinSourcePart?: (ctx: JoinSourcePartContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.joinSourcePart`.
     * @param ctx the parse tree
     */
    exitJoinSourcePart?: (ctx: JoinSourcePartContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.uniqueJoinSource`.
     * @param ctx the parse tree
     */
    enterUniqueJoinSource?: (ctx: UniqueJoinSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.uniqueJoinSource`.
     * @param ctx the parse tree
     */
    exitUniqueJoinSource?: (ctx: UniqueJoinSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.uniqueJoinExpr`.
     * @param ctx the parse tree
     */
    enterUniqueJoinExpr?: (ctx: UniqueJoinExprContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.uniqueJoinExpr`.
     * @param ctx the parse tree
     */
    exitUniqueJoinExpr?: (ctx: UniqueJoinExprContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.uniqueJoinToken`.
     * @param ctx the parse tree
     */
    enterUniqueJoinToken?: (ctx: UniqueJoinTokenContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.uniqueJoinToken`.
     * @param ctx the parse tree
     */
    exitUniqueJoinToken?: (ctx: UniqueJoinTokenContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.joinToken`.
     * @param ctx the parse tree
     */
    enterJoinToken?: (ctx: JoinTokenContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.joinToken`.
     * @param ctx the parse tree
     */
    exitJoinToken?: (ctx: JoinTokenContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.lateralView`.
     * @param ctx the parse tree
     */
    enterLateralView?: (ctx: LateralViewContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.lateralView`.
     * @param ctx the parse tree
     */
    exitLateralView?: (ctx: LateralViewContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableAlias`.
     * @param ctx the parse tree
     */
    enterTableAlias?: (ctx: TableAliasContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableAlias`.
     * @param ctx the parse tree
     */
    exitTableAlias?: (ctx: TableAliasContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableBucketSample`.
     * @param ctx the parse tree
     */
    enterTableBucketSample?: (ctx: TableBucketSampleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableBucketSample`.
     * @param ctx the parse tree
     */
    exitTableBucketSample?: (ctx: TableBucketSampleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.splitSample`.
     * @param ctx the parse tree
     */
    enterSplitSample?: (ctx: SplitSampleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.splitSample`.
     * @param ctx the parse tree
     */
    exitSplitSample?: (ctx: SplitSampleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableSample`.
     * @param ctx the parse tree
     */
    enterTableSample?: (ctx: TableSampleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableSample`.
     * @param ctx the parse tree
     */
    exitTableSample?: (ctx: TableSampleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableSource`.
     * @param ctx the parse tree
     */
    enterTableSource?: (ctx: TableSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableSource`.
     * @param ctx the parse tree
     */
    exitTableSource?: (ctx: TableSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.asOfClause`.
     * @param ctx the parse tree
     */
    enterAsOfClause?: (ctx: AsOfClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.asOfClause`.
     * @param ctx the parse tree
     */
    exitAsOfClause?: (ctx: AsOfClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.uniqueJoinTableSource`.
     * @param ctx the parse tree
     */
    enterUniqueJoinTableSource?: (ctx: UniqueJoinTableSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.uniqueJoinTableSource`.
     * @param ctx the parse tree
     */
    exitUniqueJoinTableSource?: (ctx: UniqueJoinTableSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableName`.
     * @param ctx the parse tree
     */
    enterTableName?: (ctx: TableNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableName`.
     * @param ctx the parse tree
     */
    exitTableName?: (ctx: TableNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dataBaseName`.
     * @param ctx the parse tree
     */
    enterDataBaseName?: (ctx: DataBaseNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dataBaseName`.
     * @param ctx the parse tree
     */
    exitDataBaseName?: (ctx: DataBaseNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.viewName`.
     * @param ctx the parse tree
     */
    enterViewName?: (ctx: ViewNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.viewName`.
     * @param ctx the parse tree
     */
    exitViewName?: (ctx: ViewNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.subQuerySource`.
     * @param ctx the parse tree
     */
    enterSubQuerySource?: (ctx: SubQuerySourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.subQuerySource`.
     * @param ctx the parse tree
     */
    exitSubQuerySource?: (ctx: SubQuerySourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitioningSpec`.
     * @param ctx the parse tree
     */
    enterPartitioningSpec?: (ctx: PartitioningSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitioningSpec`.
     * @param ctx the parse tree
     */
    exitPartitioningSpec?: (ctx: PartitioningSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionTableFunctionSource`.
     * @param ctx the parse tree
     */
    enterPartitionTableFunctionSource?: (ctx: PartitionTableFunctionSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionTableFunctionSource`.
     * @param ctx the parse tree
     */
    exitPartitionTableFunctionSource?: (ctx: PartitionTableFunctionSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionedTableFunction`.
     * @param ctx the parse tree
     */
    enterPartitionedTableFunction?: (ctx: PartitionedTableFunctionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionedTableFunction`.
     * @param ctx the parse tree
     */
    exitPartitionedTableFunction?: (ctx: PartitionedTableFunctionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.whereClause`.
     * @param ctx the parse tree
     */
    enterWhereClause?: (ctx: WhereClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.whereClause`.
     * @param ctx the parse tree
     */
    exitWhereClause?: (ctx: WhereClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.searchCondition`.
     * @param ctx the parse tree
     */
    enterSearchCondition?: (ctx: SearchConditionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.searchCondition`.
     * @param ctx the parse tree
     */
    exitSearchCondition?: (ctx: SearchConditionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.valuesSource`.
     * @param ctx the parse tree
     */
    enterValuesSource?: (ctx: ValuesSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.valuesSource`.
     * @param ctx the parse tree
     */
    exitValuesSource?: (ctx: ValuesSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.valuesClause`.
     * @param ctx the parse tree
     */
    enterValuesClause?: (ctx: ValuesClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.valuesClause`.
     * @param ctx the parse tree
     */
    exitValuesClause?: (ctx: ValuesClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.valuesTableConstructor`.
     * @param ctx the parse tree
     */
    enterValuesTableConstructor?: (ctx: ValuesTableConstructorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.valuesTableConstructor`.
     * @param ctx the parse tree
     */
    exitValuesTableConstructor?: (ctx: ValuesTableConstructorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.valueRowConstructor`.
     * @param ctx the parse tree
     */
    enterValueRowConstructor?: (ctx: ValueRowConstructorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.valueRowConstructor`.
     * @param ctx the parse tree
     */
    exitValueRowConstructor?: (ctx: ValueRowConstructorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.firstValueRowConstructor`.
     * @param ctx the parse tree
     */
    enterFirstValueRowConstructor?: (ctx: FirstValueRowConstructorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.firstValueRowConstructor`.
     * @param ctx the parse tree
     */
    exitFirstValueRowConstructor?: (ctx: FirstValueRowConstructorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.virtualTableSource`.
     * @param ctx the parse tree
     */
    enterVirtualTableSource?: (ctx: VirtualTableSourceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.virtualTableSource`.
     * @param ctx the parse tree
     */
    exitVirtualTableSource?: (ctx: VirtualTableSourceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectClause`.
     * @param ctx the parse tree
     */
    enterSelectClause?: (ctx: SelectClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectClause`.
     * @param ctx the parse tree
     */
    exitSelectClause?: (ctx: SelectClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.all_distinct`.
     * @param ctx the parse tree
     */
    enterAll_distinct?: (ctx: All_distinctContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.all_distinct`.
     * @param ctx the parse tree
     */
    exitAll_distinct?: (ctx: All_distinctContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectList`.
     * @param ctx the parse tree
     */
    enterSelectList?: (ctx: SelectListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectList`.
     * @param ctx the parse tree
     */
    exitSelectList?: (ctx: SelectListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectTrfmClause`.
     * @param ctx the parse tree
     */
    enterSelectTrfmClause?: (ctx: SelectTrfmClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectTrfmClause`.
     * @param ctx the parse tree
     */
    exitSelectTrfmClause?: (ctx: SelectTrfmClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectItem`.
     * @param ctx the parse tree
     */
    enterSelectItem?: (ctx: SelectItemContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectItem`.
     * @param ctx the parse tree
     */
    exitSelectItem?: (ctx: SelectItemContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.trfmClause`.
     * @param ctx the parse tree
     */
    enterTrfmClause?: (ctx: TrfmClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.trfmClause`.
     * @param ctx the parse tree
     */
    exitTrfmClause?: (ctx: TrfmClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectExpression`.
     * @param ctx the parse tree
     */
    enterSelectExpression?: (ctx: SelectExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectExpression`.
     * @param ctx the parse tree
     */
    exitSelectExpression?: (ctx: SelectExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.selectExpressionList`.
     * @param ctx the parse tree
     */
    enterSelectExpressionList?: (ctx: SelectExpressionListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.selectExpressionList`.
     * @param ctx the parse tree
     */
    exitSelectExpressionList?: (ctx: SelectExpressionListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_clause`.
     * @param ctx the parse tree
     */
    enterWindow_clause?: (ctx: Window_clauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_clause`.
     * @param ctx the parse tree
     */
    exitWindow_clause?: (ctx: Window_clauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_defn`.
     * @param ctx the parse tree
     */
    enterWindow_defn?: (ctx: Window_defnContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_defn`.
     * @param ctx the parse tree
     */
    exitWindow_defn?: (ctx: Window_defnContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_specification`.
     * @param ctx the parse tree
     */
    enterWindow_specification?: (ctx: Window_specificationContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_specification`.
     * @param ctx the parse tree
     */
    exitWindow_specification?: (ctx: Window_specificationContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_frame`.
     * @param ctx the parse tree
     */
    enterWindow_frame?: (ctx: Window_frameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_frame`.
     * @param ctx the parse tree
     */
    exitWindow_frame?: (ctx: Window_frameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_range_expression`.
     * @param ctx the parse tree
     */
    enterWindow_range_expression?: (ctx: Window_range_expressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_range_expression`.
     * @param ctx the parse tree
     */
    exitWindow_range_expression?: (ctx: Window_range_expressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_value_expression`.
     * @param ctx the parse tree
     */
    enterWindow_value_expression?: (ctx: Window_value_expressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_value_expression`.
     * @param ctx the parse tree
     */
    exitWindow_value_expression?: (ctx: Window_value_expressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_frame_start_boundary`.
     * @param ctx the parse tree
     */
    enterWindow_frame_start_boundary?: (ctx: Window_frame_start_boundaryContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_frame_start_boundary`.
     * @param ctx the parse tree
     */
    exitWindow_frame_start_boundary?: (ctx: Window_frame_start_boundaryContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.window_frame_boundary`.
     * @param ctx the parse tree
     */
    enterWindow_frame_boundary?: (ctx: Window_frame_boundaryContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.window_frame_boundary`.
     * @param ctx the parse tree
     */
    exitWindow_frame_boundary?: (ctx: Window_frame_boundaryContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.groupByClause`.
     * @param ctx the parse tree
     */
    enterGroupByClause?: (ctx: GroupByClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.groupByClause`.
     * @param ctx the parse tree
     */
    exitGroupByClause?: (ctx: GroupByClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.groupby_expression`.
     * @param ctx the parse tree
     */
    enterGroupby_expression?: (ctx: Groupby_expressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.groupby_expression`.
     * @param ctx the parse tree
     */
    exitGroupby_expression?: (ctx: Groupby_expressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.groupByEmpty`.
     * @param ctx the parse tree
     */
    enterGroupByEmpty?: (ctx: GroupByEmptyContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.groupByEmpty`.
     * @param ctx the parse tree
     */
    exitGroupByEmpty?: (ctx: GroupByEmptyContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rollupStandard`.
     * @param ctx the parse tree
     */
    enterRollupStandard?: (ctx: RollupStandardContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rollupStandard`.
     * @param ctx the parse tree
     */
    exitRollupStandard?: (ctx: RollupStandardContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rollupOldSyntax`.
     * @param ctx the parse tree
     */
    enterRollupOldSyntax?: (ctx: RollupOldSyntaxContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rollupOldSyntax`.
     * @param ctx the parse tree
     */
    exitRollupOldSyntax?: (ctx: RollupOldSyntaxContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.groupingSetExpression`.
     * @param ctx the parse tree
     */
    enterGroupingSetExpression?: (ctx: GroupingSetExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.groupingSetExpression`.
     * @param ctx the parse tree
     */
    exitGroupingSetExpression?: (ctx: GroupingSetExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.groupingSetExpressionMultiple`.
     * @param ctx the parse tree
     */
    enterGroupingSetExpressionMultiple?: (ctx: GroupingSetExpressionMultipleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.groupingSetExpressionMultiple`.
     * @param ctx the parse tree
     */
    exitGroupingSetExpressionMultiple?: (ctx: GroupingSetExpressionMultipleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.groupingExpressionSingle`.
     * @param ctx the parse tree
     */
    enterGroupingExpressionSingle?: (ctx: GroupingExpressionSingleContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.groupingExpressionSingle`.
     * @param ctx the parse tree
     */
    exitGroupingExpressionSingle?: (ctx: GroupingExpressionSingleContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.havingClause`.
     * @param ctx the parse tree
     */
    enterHavingClause?: (ctx: HavingClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.havingClause`.
     * @param ctx the parse tree
     */
    exitHavingClause?: (ctx: HavingClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.qualifyClause`.
     * @param ctx the parse tree
     */
    enterQualifyClause?: (ctx: QualifyClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.qualifyClause`.
     * @param ctx the parse tree
     */
    exitQualifyClause?: (ctx: QualifyClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.havingCondition`.
     * @param ctx the parse tree
     */
    enterHavingCondition?: (ctx: HavingConditionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.havingCondition`.
     * @param ctx the parse tree
     */
    exitHavingCondition?: (ctx: HavingConditionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressionsInParenthesis`.
     * @param ctx the parse tree
     */
    enterExpressionsInParenthesis?: (ctx: ExpressionsInParenthesisContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressionsInParenthesis`.
     * @param ctx the parse tree
     */
    exitExpressionsInParenthesis?: (ctx: ExpressionsInParenthesisContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressionsNotInParenthesis`.
     * @param ctx the parse tree
     */
    enterExpressionsNotInParenthesis?: (ctx: ExpressionsNotInParenthesisContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressionsNotInParenthesis`.
     * @param ctx the parse tree
     */
    exitExpressionsNotInParenthesis?: (ctx: ExpressionsNotInParenthesisContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressionPart`.
     * @param ctx the parse tree
     */
    enterExpressionPart?: (ctx: ExpressionPartContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressionPart`.
     * @param ctx the parse tree
     */
    exitExpressionPart?: (ctx: ExpressionPartContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressionOrDefault`.
     * @param ctx the parse tree
     */
    enterExpressionOrDefault?: (ctx: ExpressionOrDefaultContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressionOrDefault`.
     * @param ctx the parse tree
     */
    exitExpressionOrDefault?: (ctx: ExpressionOrDefaultContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.firstExpressionsWithAlias`.
     * @param ctx the parse tree
     */
    enterFirstExpressionsWithAlias?: (ctx: FirstExpressionsWithAliasContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.firstExpressionsWithAlias`.
     * @param ctx the parse tree
     */
    exitFirstExpressionsWithAlias?: (ctx: FirstExpressionsWithAliasContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressionWithAlias`.
     * @param ctx the parse tree
     */
    enterExpressionWithAlias?: (ctx: ExpressionWithAliasContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressionWithAlias`.
     * @param ctx the parse tree
     */
    exitExpressionWithAlias?: (ctx: ExpressionWithAliasContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expressions`.
     * @param ctx the parse tree
     */
    enterExpressions?: (ctx: ExpressionsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expressions`.
     * @param ctx the parse tree
     */
    exitExpressions?: (ctx: ExpressionsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnRefOrderInParenthesis`.
     * @param ctx the parse tree
     */
    enterColumnRefOrderInParenthesis?: (ctx: ColumnRefOrderInParenthesisContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnRefOrderInParenthesis`.
     * @param ctx the parse tree
     */
    exitColumnRefOrderInParenthesis?: (ctx: ColumnRefOrderInParenthesisContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.columnRefOrderNotInParenthesis`.
     * @param ctx the parse tree
     */
    enterColumnRefOrderNotInParenthesis?: (ctx: ColumnRefOrderNotInParenthesisContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.columnRefOrderNotInParenthesis`.
     * @param ctx the parse tree
     */
    exitColumnRefOrderNotInParenthesis?: (ctx: ColumnRefOrderNotInParenthesisContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.orderByClause`.
     * @param ctx the parse tree
     */
    enterOrderByClause?: (ctx: OrderByClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.orderByClause`.
     * @param ctx the parse tree
     */
    exitOrderByClause?: (ctx: OrderByClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.clusterByClause`.
     * @param ctx the parse tree
     */
    enterClusterByClause?: (ctx: ClusterByClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.clusterByClause`.
     * @param ctx the parse tree
     */
    exitClusterByClause?: (ctx: ClusterByClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionByClause`.
     * @param ctx the parse tree
     */
    enterPartitionByClause?: (ctx: PartitionByClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionByClause`.
     * @param ctx the parse tree
     */
    exitPartitionByClause?: (ctx: PartitionByClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.distributeByClause`.
     * @param ctx the parse tree
     */
    enterDistributeByClause?: (ctx: DistributeByClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.distributeByClause`.
     * @param ctx the parse tree
     */
    exitDistributeByClause?: (ctx: DistributeByClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.sortByClause`.
     * @param ctx the parse tree
     */
    enterSortByClause?: (ctx: SortByClauseContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.sortByClause`.
     * @param ctx the parse tree
     */
    exitSortByClause?: (ctx: SortByClauseContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.trimFunction`.
     * @param ctx the parse tree
     */
    enterTrimFunction?: (ctx: TrimFunctionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.trimFunction`.
     * @param ctx the parse tree
     */
    exitTrimFunction?: (ctx: TrimFunctionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.function_`.
     * @param ctx the parse tree
     */
    enterFunction_?: (ctx: Function_Context) => void;
    /**
     * Exit a parse tree produced by `HiveParser.function_`.
     * @param ctx the parse tree
     */
    exitFunction_?: (ctx: Function_Context) => void;
    /**
     * Enter a parse tree produced by `HiveParser.null_treatment`.
     * @param ctx the parse tree
     */
    enterNull_treatment?: (ctx: Null_treatmentContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.null_treatment`.
     * @param ctx the parse tree
     */
    exitNull_treatment?: (ctx: Null_treatmentContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.functionName`.
     * @param ctx the parse tree
     */
    enterFunctionName?: (ctx: FunctionNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.functionName`.
     * @param ctx the parse tree
     */
    exitFunctionName?: (ctx: FunctionNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.castExpression`.
     * @param ctx the parse tree
     */
    enterCastExpression?: (ctx: CastExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.castExpression`.
     * @param ctx the parse tree
     */
    exitCastExpression?: (ctx: CastExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.caseExpression`.
     * @param ctx the parse tree
     */
    enterCaseExpression?: (ctx: CaseExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.caseExpression`.
     * @param ctx the parse tree
     */
    exitCaseExpression?: (ctx: CaseExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.whenExpression`.
     * @param ctx the parse tree
     */
    enterWhenExpression?: (ctx: WhenExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.whenExpression`.
     * @param ctx the parse tree
     */
    exitWhenExpression?: (ctx: WhenExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.floorExpression`.
     * @param ctx the parse tree
     */
    enterFloorExpression?: (ctx: FloorExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.floorExpression`.
     * @param ctx the parse tree
     */
    exitFloorExpression?: (ctx: FloorExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.floorDateQualifiers`.
     * @param ctx the parse tree
     */
    enterFloorDateQualifiers?: (ctx: FloorDateQualifiersContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.floorDateQualifiers`.
     * @param ctx the parse tree
     */
    exitFloorDateQualifiers?: (ctx: FloorDateQualifiersContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.extractExpression`.
     * @param ctx the parse tree
     */
    enterExtractExpression?: (ctx: ExtractExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.extractExpression`.
     * @param ctx the parse tree
     */
    exitExtractExpression?: (ctx: ExtractExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.timeQualifiers`.
     * @param ctx the parse tree
     */
    enterTimeQualifiers?: (ctx: TimeQualifiersContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.timeQualifiers`.
     * @param ctx the parse tree
     */
    exitTimeQualifiers?: (ctx: TimeQualifiersContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.constant`.
     * @param ctx the parse tree
     */
    enterConstant?: (ctx: ConstantContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.constant`.
     * @param ctx the parse tree
     */
    exitConstant?: (ctx: ConstantContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.prepareStmtParam`.
     * @param ctx the parse tree
     */
    enterPrepareStmtParam?: (ctx: PrepareStmtParamContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.prepareStmtParam`.
     * @param ctx the parse tree
     */
    exitPrepareStmtParam?: (ctx: PrepareStmtParamContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.parameterIdx`.
     * @param ctx the parse tree
     */
    enterParameterIdx?: (ctx: ParameterIdxContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.parameterIdx`.
     * @param ctx the parse tree
     */
    exitParameterIdx?: (ctx: ParameterIdxContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.stringLiteralSequence`.
     * @param ctx the parse tree
     */
    enterStringLiteralSequence?: (ctx: StringLiteralSequenceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.stringLiteralSequence`.
     * @param ctx the parse tree
     */
    exitStringLiteralSequence?: (ctx: StringLiteralSequenceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.charSetStringLiteral`.
     * @param ctx the parse tree
     */
    enterCharSetStringLiteral?: (ctx: CharSetStringLiteralContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.charSetStringLiteral`.
     * @param ctx the parse tree
     */
    exitCharSetStringLiteral?: (ctx: CharSetStringLiteralContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dateLiteral`.
     * @param ctx the parse tree
     */
    enterDateLiteral?: (ctx: DateLiteralContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dateLiteral`.
     * @param ctx the parse tree
     */
    exitDateLiteral?: (ctx: DateLiteralContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.timestampLiteral`.
     * @param ctx the parse tree
     */
    enterTimestampLiteral?: (ctx: TimestampLiteralContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.timestampLiteral`.
     * @param ctx the parse tree
     */
    exitTimestampLiteral?: (ctx: TimestampLiteralContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.timestampLocalTZLiteral`.
     * @param ctx the parse tree
     */
    enterTimestampLocalTZLiteral?: (ctx: TimestampLocalTZLiteralContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.timestampLocalTZLiteral`.
     * @param ctx the parse tree
     */
    exitTimestampLocalTZLiteral?: (ctx: TimestampLocalTZLiteralContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.intervalValue`.
     * @param ctx the parse tree
     */
    enterIntervalValue?: (ctx: IntervalValueContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.intervalValue`.
     * @param ctx the parse tree
     */
    exitIntervalValue?: (ctx: IntervalValueContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.intervalLiteral`.
     * @param ctx the parse tree
     */
    enterIntervalLiteral?: (ctx: IntervalLiteralContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.intervalLiteral`.
     * @param ctx the parse tree
     */
    exitIntervalLiteral?: (ctx: IntervalLiteralContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.intervalExpression`.
     * @param ctx the parse tree
     */
    enterIntervalExpression?: (ctx: IntervalExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.intervalExpression`.
     * @param ctx the parse tree
     */
    exitIntervalExpression?: (ctx: IntervalExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.intervalQualifiers`.
     * @param ctx the parse tree
     */
    enterIntervalQualifiers?: (ctx: IntervalQualifiersContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.intervalQualifiers`.
     * @param ctx the parse tree
     */
    exitIntervalQualifiers?: (ctx: IntervalQualifiersContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.expression`.
     * @param ctx the parse tree
     */
    enterExpression?: (ctx: ExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.expression`.
     * @param ctx the parse tree
     */
    exitExpression?: (ctx: ExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.atomExpression`.
     * @param ctx the parse tree
     */
    enterAtomExpression?: (ctx: AtomExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.atomExpression`.
     * @param ctx the parse tree
     */
    exitAtomExpression?: (ctx: AtomExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceFieldExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceFieldExpression?: (ctx: PrecedenceFieldExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceFieldExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceFieldExpression?: (ctx: PrecedenceFieldExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceUnaryOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceUnaryOperator?: (ctx: PrecedenceUnaryOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceUnaryOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceUnaryOperator?: (ctx: PrecedenceUnaryOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceUnaryPrefixExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceUnaryPrefixExpression?: (ctx: PrecedenceUnaryPrefixExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceUnaryPrefixExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceUnaryPrefixExpression?: (ctx: PrecedenceUnaryPrefixExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceBitwiseXorOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceBitwiseXorOperator?: (ctx: PrecedenceBitwiseXorOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceBitwiseXorOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceBitwiseXorOperator?: (ctx: PrecedenceBitwiseXorOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceBitwiseXorExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceBitwiseXorExpression?: (ctx: PrecedenceBitwiseXorExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceBitwiseXorExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceBitwiseXorExpression?: (ctx: PrecedenceBitwiseXorExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceStarOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceStarOperator?: (ctx: PrecedenceStarOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceStarOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceStarOperator?: (ctx: PrecedenceStarOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceStarExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceStarExpression?: (ctx: PrecedenceStarExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceStarExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceStarExpression?: (ctx: PrecedenceStarExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedencePlusOperator`.
     * @param ctx the parse tree
     */
    enterPrecedencePlusOperator?: (ctx: PrecedencePlusOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedencePlusOperator`.
     * @param ctx the parse tree
     */
    exitPrecedencePlusOperator?: (ctx: PrecedencePlusOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedencePlusExpression`.
     * @param ctx the parse tree
     */
    enterPrecedencePlusExpression?: (ctx: PrecedencePlusExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedencePlusExpression`.
     * @param ctx the parse tree
     */
    exitPrecedencePlusExpression?: (ctx: PrecedencePlusExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceConcatenateOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceConcatenateOperator?: (ctx: PrecedenceConcatenateOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceConcatenateOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceConcatenateOperator?: (ctx: PrecedenceConcatenateOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceConcatenateExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceConcatenateExpression?: (ctx: PrecedenceConcatenateExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceConcatenateExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceConcatenateExpression?: (ctx: PrecedenceConcatenateExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceAmpersandOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceAmpersandOperator?: (ctx: PrecedenceAmpersandOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceAmpersandOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceAmpersandOperator?: (ctx: PrecedenceAmpersandOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceAmpersandExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceAmpersandExpression?: (ctx: PrecedenceAmpersandExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceAmpersandExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceAmpersandExpression?: (ctx: PrecedenceAmpersandExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceBitwiseOrOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceBitwiseOrOperator?: (ctx: PrecedenceBitwiseOrOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceBitwiseOrOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceBitwiseOrOperator?: (ctx: PrecedenceBitwiseOrOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceBitwiseOrExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceBitwiseOrExpression?: (ctx: PrecedenceBitwiseOrExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceBitwiseOrExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceBitwiseOrExpression?: (ctx: PrecedenceBitwiseOrExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceRegexpOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceRegexpOperator?: (ctx: PrecedenceRegexpOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceRegexpOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceRegexpOperator?: (ctx: PrecedenceRegexpOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarOperator?: (ctx: PrecedenceSimilarOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarOperator?: (ctx: PrecedenceSimilarOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.subQueryExpression`.
     * @param ctx the parse tree
     */
    enterSubQueryExpression?: (ctx: SubQueryExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.subQueryExpression`.
     * @param ctx the parse tree
     */
    exitSubQueryExpression?: (ctx: SubQueryExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpression?: (ctx: PrecedenceSimilarExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpression?: (ctx: PrecedenceSimilarExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpressionMain`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpressionMain?: (ctx: PrecedenceSimilarExpressionMainContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpressionMain`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpressionMain?: (ctx: PrecedenceSimilarExpressionMainContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpressionPart`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpressionPart?: (ctx: PrecedenceSimilarExpressionPartContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpressionPart`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpressionPart?: (ctx: PrecedenceSimilarExpressionPartContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpressionAtom`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpressionAtom?: (ctx: PrecedenceSimilarExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpressionAtom`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpressionAtom?: (ctx: PrecedenceSimilarExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpressionQuantifierPredicate`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpressionQuantifierPredicate?: (ctx: PrecedenceSimilarExpressionQuantifierPredicateContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpressionQuantifierPredicate`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpressionQuantifierPredicate?: (ctx: PrecedenceSimilarExpressionQuantifierPredicateContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.quantifierType`.
     * @param ctx the parse tree
     */
    enterQuantifierType?: (ctx: QuantifierTypeContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.quantifierType`.
     * @param ctx the parse tree
     */
    exitQuantifierType?: (ctx: QuantifierTypeContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpressionIn`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpressionIn?: (ctx: PrecedenceSimilarExpressionInContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpressionIn`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpressionIn?: (ctx: PrecedenceSimilarExpressionInContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceSimilarExpressionPartNot`.
     * @param ctx the parse tree
     */
    enterPrecedenceSimilarExpressionPartNot?: (ctx: PrecedenceSimilarExpressionPartNotContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceSimilarExpressionPartNot`.
     * @param ctx the parse tree
     */
    exitPrecedenceSimilarExpressionPartNot?: (ctx: PrecedenceSimilarExpressionPartNotContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceDistinctOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceDistinctOperator?: (ctx: PrecedenceDistinctOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceDistinctOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceDistinctOperator?: (ctx: PrecedenceDistinctOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceEqualOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceEqualOperator?: (ctx: PrecedenceEqualOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceEqualOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceEqualOperator?: (ctx: PrecedenceEqualOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceEqualExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceEqualExpression?: (ctx: PrecedenceEqualExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceEqualExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceEqualExpression?: (ctx: PrecedenceEqualExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.isCondition`.
     * @param ctx the parse tree
     */
    enterIsCondition?: (ctx: IsConditionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.isCondition`.
     * @param ctx the parse tree
     */
    exitIsCondition?: (ctx: IsConditionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceUnarySuffixExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceUnarySuffixExpression?: (ctx: PrecedenceUnarySuffixExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceUnarySuffixExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceUnarySuffixExpression?: (ctx: PrecedenceUnarySuffixExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceNotOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceNotOperator?: (ctx: PrecedenceNotOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceNotOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceNotOperator?: (ctx: PrecedenceNotOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceNotExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceNotExpression?: (ctx: PrecedenceNotExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceNotExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceNotExpression?: (ctx: PrecedenceNotExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceAndOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceAndOperator?: (ctx: PrecedenceAndOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceAndOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceAndOperator?: (ctx: PrecedenceAndOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceAndExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceAndExpression?: (ctx: PrecedenceAndExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceAndExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceAndExpression?: (ctx: PrecedenceAndExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceOrOperator`.
     * @param ctx the parse tree
     */
    enterPrecedenceOrOperator?: (ctx: PrecedenceOrOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceOrOperator`.
     * @param ctx the parse tree
     */
    exitPrecedenceOrOperator?: (ctx: PrecedenceOrOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.precedenceOrExpression`.
     * @param ctx the parse tree
     */
    enterPrecedenceOrExpression?: (ctx: PrecedenceOrExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.precedenceOrExpression`.
     * @param ctx the parse tree
     */
    exitPrecedenceOrExpression?: (ctx: PrecedenceOrExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.booleanValue`.
     * @param ctx the parse tree
     */
    enterBooleanValue?: (ctx: BooleanValueContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.booleanValue`.
     * @param ctx the parse tree
     */
    exitBooleanValue?: (ctx: BooleanValueContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.booleanValueTok`.
     * @param ctx the parse tree
     */
    enterBooleanValueTok?: (ctx: BooleanValueTokContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.booleanValueTok`.
     * @param ctx the parse tree
     */
    exitBooleanValueTok?: (ctx: BooleanValueTokContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.tableOrPartition`.
     * @param ctx the parse tree
     */
    enterTableOrPartition?: (ctx: TableOrPartitionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.tableOrPartition`.
     * @param ctx the parse tree
     */
    exitTableOrPartition?: (ctx: TableOrPartitionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionSpec`.
     * @param ctx the parse tree
     */
    enterPartitionSpec?: (ctx: PartitionSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionSpec`.
     * @param ctx the parse tree
     */
    exitPartitionSpec?: (ctx: PartitionSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionVal`.
     * @param ctx the parse tree
     */
    enterPartitionVal?: (ctx: PartitionValContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionVal`.
     * @param ctx the parse tree
     */
    exitPartitionVal?: (ctx: PartitionValContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionSelectorSpec`.
     * @param ctx the parse tree
     */
    enterPartitionSelectorSpec?: (ctx: PartitionSelectorSpecContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionSelectorSpec`.
     * @param ctx the parse tree
     */
    exitPartitionSelectorSpec?: (ctx: PartitionSelectorSpecContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionSelectorVal`.
     * @param ctx the parse tree
     */
    enterPartitionSelectorVal?: (ctx: PartitionSelectorValContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionSelectorVal`.
     * @param ctx the parse tree
     */
    exitPartitionSelectorVal?: (ctx: PartitionSelectorValContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.partitionSelectorOperator`.
     * @param ctx the parse tree
     */
    enterPartitionSelectorOperator?: (ctx: PartitionSelectorOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.partitionSelectorOperator`.
     * @param ctx the parse tree
     */
    exitPartitionSelectorOperator?: (ctx: PartitionSelectorOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.subQuerySelectorOperator`.
     * @param ctx the parse tree
     */
    enterSubQuerySelectorOperator?: (ctx: SubQuerySelectorOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.subQuerySelectorOperator`.
     * @param ctx the parse tree
     */
    exitSubQuerySelectorOperator?: (ctx: SubQuerySelectorOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.sysFuncNames`.
     * @param ctx the parse tree
     */
    enterSysFuncNames?: (ctx: SysFuncNamesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.sysFuncNames`.
     * @param ctx the parse tree
     */
    exitSysFuncNames?: (ctx: SysFuncNamesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.descFuncNames`.
     * @param ctx the parse tree
     */
    enterDescFuncNames?: (ctx: DescFuncNamesContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.descFuncNames`.
     * @param ctx the parse tree
     */
    exitDescFuncNames?: (ctx: DescFuncNamesContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.id_`.
     * @param ctx the parse tree
     */
    enterId_?: (ctx: Id_Context) => void;
    /**
     * Exit a parse tree produced by `HiveParser.id_`.
     * @param ctx the parse tree
     */
    exitId_?: (ctx: Id_Context) => void;
    /**
     * Enter a parse tree produced by `HiveParser.functionIdentifier`.
     * @param ctx the parse tree
     */
    enterFunctionIdentifier?: (ctx: FunctionIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.functionIdentifier`.
     * @param ctx the parse tree
     */
    exitFunctionIdentifier?: (ctx: FunctionIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.principalIdentifier`.
     * @param ctx the parse tree
     */
    enterPrincipalIdentifier?: (ctx: PrincipalIdentifierContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.principalIdentifier`.
     * @param ctx the parse tree
     */
    exitPrincipalIdentifier?: (ctx: PrincipalIdentifierContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.nonReserved`.
     * @param ctx the parse tree
     */
    enterNonReserved?: (ctx: NonReservedContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.nonReserved`.
     * @param ctx the parse tree
     */
    exitNonReserved?: (ctx: NonReservedContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.sql11ReservedKeywordsUsedAsFunctionName`.
     * @param ctx the parse tree
     */
    enterSql11ReservedKeywordsUsedAsFunctionName?: (ctx: Sql11ReservedKeywordsUsedAsFunctionNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.sql11ReservedKeywordsUsedAsFunctionName`.
     * @param ctx the parse tree
     */
    exitSql11ReservedKeywordsUsedAsFunctionName?: (ctx: Sql11ReservedKeywordsUsedAsFunctionNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.hint`.
     * @param ctx the parse tree
     */
    enterHint?: (ctx: HintContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.hint`.
     * @param ctx the parse tree
     */
    exitHint?: (ctx: HintContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.hintList`.
     * @param ctx the parse tree
     */
    enterHintList?: (ctx: HintListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.hintList`.
     * @param ctx the parse tree
     */
    exitHintList?: (ctx: HintListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.hintItem`.
     * @param ctx the parse tree
     */
    enterHintItem?: (ctx: HintItemContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.hintItem`.
     * @param ctx the parse tree
     */
    exitHintItem?: (ctx: HintItemContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.hintName`.
     * @param ctx the parse tree
     */
    enterHintName?: (ctx: HintNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.hintName`.
     * @param ctx the parse tree
     */
    exitHintName?: (ctx: HintNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.hintArgs`.
     * @param ctx the parse tree
     */
    enterHintArgs?: (ctx: HintArgsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.hintArgs`.
     * @param ctx the parse tree
     */
    exitHintArgs?: (ctx: HintArgsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.hintArgName`.
     * @param ctx the parse tree
     */
    enterHintArgName?: (ctx: HintArgNameContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.hintArgName`.
     * @param ctx the parse tree
     */
    exitHintArgName?: (ctx: HintArgNameContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.prepareStatement`.
     * @param ctx the parse tree
     */
    enterPrepareStatement?: (ctx: PrepareStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.prepareStatement`.
     * @param ctx the parse tree
     */
    exitPrepareStatement?: (ctx: PrepareStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.executeStatement`.
     * @param ctx the parse tree
     */
    enterExecuteStatement?: (ctx: ExecuteStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.executeStatement`.
     * @param ctx the parse tree
     */
    exitExecuteStatement?: (ctx: ExecuteStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.executeParamList`.
     * @param ctx the parse tree
     */
    enterExecuteParamList?: (ctx: ExecuteParamListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.executeParamList`.
     * @param ctx the parse tree
     */
    exitExecuteParamList?: (ctx: ExecuteParamListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.resourcePlanDdlStatements`.
     * @param ctx the parse tree
     */
    enterResourcePlanDdlStatements?: (ctx: ResourcePlanDdlStatementsContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.resourcePlanDdlStatements`.
     * @param ctx the parse tree
     */
    exitResourcePlanDdlStatements?: (ctx: ResourcePlanDdlStatementsContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rpAssign`.
     * @param ctx the parse tree
     */
    enterRpAssign?: (ctx: RpAssignContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rpAssign`.
     * @param ctx the parse tree
     */
    exitRpAssign?: (ctx: RpAssignContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rpAssignList`.
     * @param ctx the parse tree
     */
    enterRpAssignList?: (ctx: RpAssignListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rpAssignList`.
     * @param ctx the parse tree
     */
    exitRpAssignList?: (ctx: RpAssignListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rpUnassign`.
     * @param ctx the parse tree
     */
    enterRpUnassign?: (ctx: RpUnassignContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rpUnassign`.
     * @param ctx the parse tree
     */
    exitRpUnassign?: (ctx: RpUnassignContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.rpUnassignList`.
     * @param ctx the parse tree
     */
    enterRpUnassignList?: (ctx: RpUnassignListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.rpUnassignList`.
     * @param ctx the parse tree
     */
    exitRpUnassignList?: (ctx: RpUnassignListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createResourcePlanStatement`.
     * @param ctx the parse tree
     */
    enterCreateResourcePlanStatement?: (ctx: CreateResourcePlanStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createResourcePlanStatement`.
     * @param ctx the parse tree
     */
    exitCreateResourcePlanStatement?: (ctx: CreateResourcePlanStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.withReplace`.
     * @param ctx the parse tree
     */
    enterWithReplace?: (ctx: WithReplaceContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.withReplace`.
     * @param ctx the parse tree
     */
    exitWithReplace?: (ctx: WithReplaceContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.activate`.
     * @param ctx the parse tree
     */
    enterActivate?: (ctx: ActivateContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.activate`.
     * @param ctx the parse tree
     */
    exitActivate?: (ctx: ActivateContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.enable`.
     * @param ctx the parse tree
     */
    enterEnable?: (ctx: EnableContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.enable`.
     * @param ctx the parse tree
     */
    exitEnable?: (ctx: EnableContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.disable`.
     * @param ctx the parse tree
     */
    enterDisable?: (ctx: DisableContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.disable`.
     * @param ctx the parse tree
     */
    exitDisable?: (ctx: DisableContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.unmanaged`.
     * @param ctx the parse tree
     */
    enterUnmanaged?: (ctx: UnmanagedContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.unmanaged`.
     * @param ctx the parse tree
     */
    exitUnmanaged?: (ctx: UnmanagedContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterResourcePlanStatement`.
     * @param ctx the parse tree
     */
    enterAlterResourcePlanStatement?: (ctx: AlterResourcePlanStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterResourcePlanStatement`.
     * @param ctx the parse tree
     */
    exitAlterResourcePlanStatement?: (ctx: AlterResourcePlanStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.globalWmStatement`.
     * @param ctx the parse tree
     */
    enterGlobalWmStatement?: (ctx: GlobalWmStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.globalWmStatement`.
     * @param ctx the parse tree
     */
    exitGlobalWmStatement?: (ctx: GlobalWmStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.replaceResourcePlanStatement`.
     * @param ctx the parse tree
     */
    enterReplaceResourcePlanStatement?: (ctx: ReplaceResourcePlanStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.replaceResourcePlanStatement`.
     * @param ctx the parse tree
     */
    exitReplaceResourcePlanStatement?: (ctx: ReplaceResourcePlanStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropResourcePlanStatement`.
     * @param ctx the parse tree
     */
    enterDropResourcePlanStatement?: (ctx: DropResourcePlanStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropResourcePlanStatement`.
     * @param ctx the parse tree
     */
    exitDropResourcePlanStatement?: (ctx: DropResourcePlanStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.poolPath`.
     * @param ctx the parse tree
     */
    enterPoolPath?: (ctx: PoolPathContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.poolPath`.
     * @param ctx the parse tree
     */
    exitPoolPath?: (ctx: PoolPathContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerExpression`.
     * @param ctx the parse tree
     */
    enterTriggerExpression?: (ctx: TriggerExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerExpression`.
     * @param ctx the parse tree
     */
    exitTriggerExpression?: (ctx: TriggerExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerExpressionStandalone`.
     * @param ctx the parse tree
     */
    enterTriggerExpressionStandalone?: (ctx: TriggerExpressionStandaloneContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerExpressionStandalone`.
     * @param ctx the parse tree
     */
    exitTriggerExpressionStandalone?: (ctx: TriggerExpressionStandaloneContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerOrExpression`.
     * @param ctx the parse tree
     */
    enterTriggerOrExpression?: (ctx: TriggerOrExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerOrExpression`.
     * @param ctx the parse tree
     */
    exitTriggerOrExpression?: (ctx: TriggerOrExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerAndExpression`.
     * @param ctx the parse tree
     */
    enterTriggerAndExpression?: (ctx: TriggerAndExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerAndExpression`.
     * @param ctx the parse tree
     */
    exitTriggerAndExpression?: (ctx: TriggerAndExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerAtomExpression`.
     * @param ctx the parse tree
     */
    enterTriggerAtomExpression?: (ctx: TriggerAtomExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerAtomExpression`.
     * @param ctx the parse tree
     */
    exitTriggerAtomExpression?: (ctx: TriggerAtomExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerLiteral`.
     * @param ctx the parse tree
     */
    enterTriggerLiteral?: (ctx: TriggerLiteralContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerLiteral`.
     * @param ctx the parse tree
     */
    exitTriggerLiteral?: (ctx: TriggerLiteralContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.comparisionOperator`.
     * @param ctx the parse tree
     */
    enterComparisionOperator?: (ctx: ComparisionOperatorContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.comparisionOperator`.
     * @param ctx the parse tree
     */
    exitComparisionOperator?: (ctx: ComparisionOperatorContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerActionExpression`.
     * @param ctx the parse tree
     */
    enterTriggerActionExpression?: (ctx: TriggerActionExpressionContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerActionExpression`.
     * @param ctx the parse tree
     */
    exitTriggerActionExpression?: (ctx: TriggerActionExpressionContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.triggerActionExpressionStandalone`.
     * @param ctx the parse tree
     */
    enterTriggerActionExpressionStandalone?: (ctx: TriggerActionExpressionStandaloneContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.triggerActionExpressionStandalone`.
     * @param ctx the parse tree
     */
    exitTriggerActionExpressionStandalone?: (ctx: TriggerActionExpressionStandaloneContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createTriggerStatement`.
     * @param ctx the parse tree
     */
    enterCreateTriggerStatement?: (ctx: CreateTriggerStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createTriggerStatement`.
     * @param ctx the parse tree
     */
    exitCreateTriggerStatement?: (ctx: CreateTriggerStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterTriggerStatement`.
     * @param ctx the parse tree
     */
    enterAlterTriggerStatement?: (ctx: AlterTriggerStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterTriggerStatement`.
     * @param ctx the parse tree
     */
    exitAlterTriggerStatement?: (ctx: AlterTriggerStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropTriggerStatement`.
     * @param ctx the parse tree
     */
    enterDropTriggerStatement?: (ctx: DropTriggerStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropTriggerStatement`.
     * @param ctx the parse tree
     */
    exitDropTriggerStatement?: (ctx: DropTriggerStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.poolAssign`.
     * @param ctx the parse tree
     */
    enterPoolAssign?: (ctx: PoolAssignContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.poolAssign`.
     * @param ctx the parse tree
     */
    exitPoolAssign?: (ctx: PoolAssignContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.poolAssignList`.
     * @param ctx the parse tree
     */
    enterPoolAssignList?: (ctx: PoolAssignListContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.poolAssignList`.
     * @param ctx the parse tree
     */
    exitPoolAssignList?: (ctx: PoolAssignListContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createPoolStatement`.
     * @param ctx the parse tree
     */
    enterCreatePoolStatement?: (ctx: CreatePoolStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createPoolStatement`.
     * @param ctx the parse tree
     */
    exitCreatePoolStatement?: (ctx: CreatePoolStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterPoolStatement`.
     * @param ctx the parse tree
     */
    enterAlterPoolStatement?: (ctx: AlterPoolStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterPoolStatement`.
     * @param ctx the parse tree
     */
    exitAlterPoolStatement?: (ctx: AlterPoolStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropPoolStatement`.
     * @param ctx the parse tree
     */
    enterDropPoolStatement?: (ctx: DropPoolStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropPoolStatement`.
     * @param ctx the parse tree
     */
    exitDropPoolStatement?: (ctx: DropPoolStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.createMappingStatement`.
     * @param ctx the parse tree
     */
    enterCreateMappingStatement?: (ctx: CreateMappingStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.createMappingStatement`.
     * @param ctx the parse tree
     */
    exitCreateMappingStatement?: (ctx: CreateMappingStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.alterMappingStatement`.
     * @param ctx the parse tree
     */
    enterAlterMappingStatement?: (ctx: AlterMappingStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.alterMappingStatement`.
     * @param ctx the parse tree
     */
    exitAlterMappingStatement?: (ctx: AlterMappingStatementContext) => void;
    /**
     * Enter a parse tree produced by `HiveParser.dropMappingStatement`.
     * @param ctx the parse tree
     */
    enterDropMappingStatement?: (ctx: DropMappingStatementContext) => void;
    /**
     * Exit a parse tree produced by `HiveParser.dropMappingStatement`.
     * @param ctx the parse tree
     */
    exitDropMappingStatement?: (ctx: DropMappingStatementContext) => void;

    visitTerminal(node: TerminalNode): void {}
    visitErrorNode(node: ErrorNode): void {}
    enterEveryRule(node: ParserRuleContext): void {}
    exitEveryRule(node: ParserRuleContext): void {}
}

