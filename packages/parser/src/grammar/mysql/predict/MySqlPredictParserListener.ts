// Generated from ./src/mysql/predict/MySqlPredictParser.g4 by ANTLR 4.13.1

import { ErrorNode, ParseTreeListener, ParserRuleContext, TerminalNode } from "antlr4ng";


	import { SQLParserBase } from './sql-parser-base';


import { ProgramContext } from "./MySqlPredictParser.js";
import { SingleStatementContext } from "./MySqlPredictParser.js";
import { SemiSqlStatementContext } from "./MySqlPredictParser.js";
import { SqlStatementContext } from "./MySqlPredictParser.js";
import { EmptyStatement_Context } from "./MySqlPredictParser.js";
import { DdlStatementContext } from "./MySqlPredictParser.js";
import { DmlStatementContext } from "./MySqlPredictParser.js";
import { TransactionStatementContext } from "./MySqlPredictParser.js";
import { ReplicationStatementContext } from "./MySqlPredictParser.js";
import { PreparedStatementContext } from "./MySqlPredictParser.js";
import { CompoundStatementContext } from "./MySqlPredictParser.js";
import { AdministrationStatementContext } from "./MySqlPredictParser.js";
import { UtilityStatementContext } from "./MySqlPredictParser.js";
import { CreateDatabaseContext } from "./MySqlPredictParser.js";
import { CreateEventContext } from "./MySqlPredictParser.js";
import { CreateIndexContext } from "./MySqlPredictParser.js";
import { CreateLogfileGroupContext } from "./MySqlPredictParser.js";
import { CreateProcedureContext } from "./MySqlPredictParser.js";
import { CreateRoleContext } from "./MySqlPredictParser.js";
import { CreateServerContext } from "./MySqlPredictParser.js";
import { QueryCreateTableContext } from "./MySqlPredictParser.js";
import { CopyCreateTableContext } from "./MySqlPredictParser.js";
import { ColumnCreateTableContext } from "./MySqlPredictParser.js";
import { CreateTablespaceInnodbContext } from "./MySqlPredictParser.js";
import { CreateTablespaceNdbContext } from "./MySqlPredictParser.js";
import { CreateTriggerContext } from "./MySqlPredictParser.js";
import { WithClauseContext } from "./MySqlPredictParser.js";
import { CommonTableExpressionsContext } from "./MySqlPredictParser.js";
import { CreateViewContext } from "./MySqlPredictParser.js";
import { CreateDatabaseOptionContext } from "./MySqlPredictParser.js";
import { CharSetContext } from "./MySqlPredictParser.js";
import { CurrentUserExpressionContext } from "./MySqlPredictParser.js";
import { OwnerStatementContext } from "./MySqlPredictParser.js";
import { PreciseScheduleContext } from "./MySqlPredictParser.js";
import { IntervalScheduleContext } from "./MySqlPredictParser.js";
import { TimestampValueContext } from "./MySqlPredictParser.js";
import { IntervalExprContext } from "./MySqlPredictParser.js";
import { IntervalTypeContext } from "./MySqlPredictParser.js";
import { EnableTypeContext } from "./MySqlPredictParser.js";
import { IndexTypeContext } from "./MySqlPredictParser.js";
import { IndexOptionContext } from "./MySqlPredictParser.js";
import { ProcedureParameterContext } from "./MySqlPredictParser.js";
import { RoutineCommentContext } from "./MySqlPredictParser.js";
import { RoutineLanguageContext } from "./MySqlPredictParser.js";
import { RoutineBehaviorContext } from "./MySqlPredictParser.js";
import { RoutineDataContext } from "./MySqlPredictParser.js";
import { RoutineSecurityContext } from "./MySqlPredictParser.js";
import { ServerOptionContext } from "./MySqlPredictParser.js";
import { CreateDefinitionsContext } from "./MySqlPredictParser.js";
import { CreateDefinitionContext } from "./MySqlPredictParser.js";
import { CheckConstraintDefinitionContext } from "./MySqlPredictParser.js";
import { ConstraintSymbolContext } from "./MySqlPredictParser.js";
import { ColumnDefinitionContext } from "./MySqlPredictParser.js";
import { NullColumnConstraintContext } from "./MySqlPredictParser.js";
import { DefaultColumnConstraintContext } from "./MySqlPredictParser.js";
import { VisibilityColumnConstraintContext } from "./MySqlPredictParser.js";
import { InvisibilityColumnConstraintContext } from "./MySqlPredictParser.js";
import { AutoIncrementColumnConstraintContext } from "./MySqlPredictParser.js";
import { PrimaryKeyColumnConstraintContext } from "./MySqlPredictParser.js";
import { UniqueKeyColumnConstraintContext } from "./MySqlPredictParser.js";
import { CommentColumnConstraintContext } from "./MySqlPredictParser.js";
import { FormatColumnConstraintContext } from "./MySqlPredictParser.js";
import { StorageColumnConstraintContext } from "./MySqlPredictParser.js";
import { ReferenceColumnConstraintContext } from "./MySqlPredictParser.js";
import { CollateColumnConstraintContext } from "./MySqlPredictParser.js";
import { GeneratedColumnConstraintContext } from "./MySqlPredictParser.js";
import { SerialDefaultColumnConstraintContext } from "./MySqlPredictParser.js";
import { CheckExprContext } from "./MySqlPredictParser.js";
import { ReferenceDefinitionContext } from "./MySqlPredictParser.js";
import { ReferenceActionContext } from "./MySqlPredictParser.js";
import { ReferenceControlTypeContext } from "./MySqlPredictParser.js";
import { TableOptionEngineContext } from "./MySqlPredictParser.js";
import { TableOptionEngineAttributeContext } from "./MySqlPredictParser.js";
import { TableOptionAutoextendSizeContext } from "./MySqlPredictParser.js";
import { TableOptionAutoIncrementContext } from "./MySqlPredictParser.js";
import { TableOptionAverageContext } from "./MySqlPredictParser.js";
import { TableOptionCharsetContext } from "./MySqlPredictParser.js";
import { TableOptionChecksumContext } from "./MySqlPredictParser.js";
import { TableOptionCollateContext } from "./MySqlPredictParser.js";
import { TableOptionCommentContext } from "./MySqlPredictParser.js";
import { TableOptionCompressionContext } from "./MySqlPredictParser.js";
import { TableOptionConnectionContext } from "./MySqlPredictParser.js";
import { TableOptionDataDirectoryContext } from "./MySqlPredictParser.js";
import { TableOptionDelayContext } from "./MySqlPredictParser.js";
import { TableOptionEncryptionContext } from "./MySqlPredictParser.js";
import { TableOptionPageCompressedContext } from "./MySqlPredictParser.js";
import { TableOptionPageCompressionLevelContext } from "./MySqlPredictParser.js";
import { TableOptionEncryptionKeyIdContext } from "./MySqlPredictParser.js";
import { TableOptionIndexDirectoryContext } from "./MySqlPredictParser.js";
import { TableOptionInsertMethodContext } from "./MySqlPredictParser.js";
import { TableOptionKeyBlockSizeContext } from "./MySqlPredictParser.js";
import { TableOptionMaxRowsContext } from "./MySqlPredictParser.js";
import { TableOptionMinRowsContext } from "./MySqlPredictParser.js";
import { TableOptionPackKeysContext } from "./MySqlPredictParser.js";
import { TableOptionPasswordContext } from "./MySqlPredictParser.js";
import { TableOptionRowFormatContext } from "./MySqlPredictParser.js";
import { TableOptionStartTransactionContext } from "./MySqlPredictParser.js";
import { TableOptionSecondaryEngineAttributeContext } from "./MySqlPredictParser.js";
import { TableOptionRecalculationContext } from "./MySqlPredictParser.js";
import { TableOptionPersistentContext } from "./MySqlPredictParser.js";
import { TableOptionSamplePageContext } from "./MySqlPredictParser.js";
import { TableOptionTablespaceContext } from "./MySqlPredictParser.js";
import { TableOptionTableTypeContext } from "./MySqlPredictParser.js";
import { TableOptionTransactionalContext } from "./MySqlPredictParser.js";
import { TableOptionUnionContext } from "./MySqlPredictParser.js";
import { TableTypeContext } from "./MySqlPredictParser.js";
import { TablespaceStorageContext } from "./MySqlPredictParser.js";
import { PartitionDefinitionsContext } from "./MySqlPredictParser.js";
import { PartitionFunctionHashContext } from "./MySqlPredictParser.js";
import { PartitionFunctionKeyContext } from "./MySqlPredictParser.js";
import { PartitionFunctionRangeContext } from "./MySqlPredictParser.js";
import { PartitionFunctionListContext } from "./MySqlPredictParser.js";
import { SubPartitionFunctionHashContext } from "./MySqlPredictParser.js";
import { SubPartitionFunctionKeyContext } from "./MySqlPredictParser.js";
import { PartitionComparisonContext } from "./MySqlPredictParser.js";
import { PartitionListAtomContext } from "./MySqlPredictParser.js";
import { PartitionListVectorContext } from "./MySqlPredictParser.js";
import { PartitionSimpleContext } from "./MySqlPredictParser.js";
import { PartitionDefinerAtomContext } from "./MySqlPredictParser.js";
import { PartitionDefinerVectorContext } from "./MySqlPredictParser.js";
import { SubpartitionDefinitionContext } from "./MySqlPredictParser.js";
import { PartitionOptionEngineContext } from "./MySqlPredictParser.js";
import { PartitionOptionCommentContext } from "./MySqlPredictParser.js";
import { PartitionOptionDataDirectoryContext } from "./MySqlPredictParser.js";
import { PartitionOptionIndexDirectoryContext } from "./MySqlPredictParser.js";
import { PartitionOptionMaxRowsContext } from "./MySqlPredictParser.js";
import { PartitionOptionMinRowsContext } from "./MySqlPredictParser.js";
import { PartitionOptionTablespaceContext } from "./MySqlPredictParser.js";
import { PartitionOptionNodeGroupContext } from "./MySqlPredictParser.js";
import { AlterSimpleDatabaseContext } from "./MySqlPredictParser.js";
import { AlterUpgradeNameContext } from "./MySqlPredictParser.js";
import { AlterEventContext } from "./MySqlPredictParser.js";
import { AlterFunctionContext } from "./MySqlPredictParser.js";
import { AlterInstanceContext } from "./MySqlPredictParser.js";
import { AlterLogfileGroupContext } from "./MySqlPredictParser.js";
import { AlterProcedureContext } from "./MySqlPredictParser.js";
import { AlterServerContext } from "./MySqlPredictParser.js";
import { AlterTableContext } from "./MySqlPredictParser.js";
import { AlterTablespaceContext } from "./MySqlPredictParser.js";
import { AlterViewContext } from "./MySqlPredictParser.js";
import { AlterByTableOptionContext } from "./MySqlPredictParser.js";
import { AlterByAddColumnContext } from "./MySqlPredictParser.js";
import { AlterByAddColumnsContext } from "./MySqlPredictParser.js";
import { AlterByAddIndexContext } from "./MySqlPredictParser.js";
import { AlterByAddSpecialIndexContext } from "./MySqlPredictParser.js";
import { AlterByAddPrimaryKeyContext } from "./MySqlPredictParser.js";
import { AlterByAddUniqueKeyContext } from "./MySqlPredictParser.js";
import { AlterByAddForeignKeyContext } from "./MySqlPredictParser.js";
import { AlterByAddCheckTableConstraintContext } from "./MySqlPredictParser.js";
import { AlterByDropConstraintCheckContext } from "./MySqlPredictParser.js";
import { AlterByAlterCheckTableConstraintContext } from "./MySqlPredictParser.js";
import { AlterBySetAlgorithmContext } from "./MySqlPredictParser.js";
import { AlterByAlterColumnDefaultContext } from "./MySqlPredictParser.js";
import { AlterByAlterIndexVisibilityContext } from "./MySqlPredictParser.js";
import { AlterByChangeColumnContext } from "./MySqlPredictParser.js";
import { AlterByDefaultCharsetContext } from "./MySqlPredictParser.js";
import { AlterByConvertCharsetContext } from "./MySqlPredictParser.js";
import { AlterKeysContext } from "./MySqlPredictParser.js";
import { AlterTablespaceOptionContext } from "./MySqlPredictParser.js";
import { AlterByDropColumnContext } from "./MySqlPredictParser.js";
import { AlterByDropIndexContext } from "./MySqlPredictParser.js";
import { AlterByDropPrimaryKeyContext } from "./MySqlPredictParser.js";
import { AlterByDropForeignKeyContext } from "./MySqlPredictParser.js";
import { AlterByForceContext } from "./MySqlPredictParser.js";
import { AlterByLockContext } from "./MySqlPredictParser.js";
import { AlterByModifyColumnContext } from "./MySqlPredictParser.js";
import { AlterByOrderContext } from "./MySqlPredictParser.js";
import { AlterByRenameColumnContext } from "./MySqlPredictParser.js";
import { AlterByRenameIndexContext } from "./MySqlPredictParser.js";
import { AlterByRenameContext } from "./MySqlPredictParser.js";
import { AlterByValidateContext } from "./MySqlPredictParser.js";
import { AlterPartitionContext } from "./MySqlPredictParser.js";
import { AlterByAddPartitionContext } from "./MySqlPredictParser.js";
import { AlterByDropPartitionContext } from "./MySqlPredictParser.js";
import { AlterByDiscardPartitionContext } from "./MySqlPredictParser.js";
import { AlterByImportPartitionContext } from "./MySqlPredictParser.js";
import { AlterByTruncatePartitionContext } from "./MySqlPredictParser.js";
import { AlterByCoalescePartitionContext } from "./MySqlPredictParser.js";
import { AlterByReorganizePartitionContext } from "./MySqlPredictParser.js";
import { AlterByExchangePartitionContext } from "./MySqlPredictParser.js";
import { AlterByAnalyzePartitionContext } from "./MySqlPredictParser.js";
import { AlterByCheckPartitionContext } from "./MySqlPredictParser.js";
import { AlterByOptimizePartitionContext } from "./MySqlPredictParser.js";
import { AlterByRebuildPartitionContext } from "./MySqlPredictParser.js";
import { AlterByRepairPartitionContext } from "./MySqlPredictParser.js";
import { AlterByRemovePartitioningContext } from "./MySqlPredictParser.js";
import { AlterByUpgradePartitioningContext } from "./MySqlPredictParser.js";
import { DropDatabaseContext } from "./MySqlPredictParser.js";
import { DropEventContext } from "./MySqlPredictParser.js";
import { DropIndexContext } from "./MySqlPredictParser.js";
import { DropLogfileGroupContext } from "./MySqlPredictParser.js";
import { DropProcedureContext } from "./MySqlPredictParser.js";
import { DropFunctionContext } from "./MySqlPredictParser.js";
import { DropServerContext } from "./MySqlPredictParser.js";
import { DropSpatialContext } from "./MySqlPredictParser.js";
import { DropTableContext } from "./MySqlPredictParser.js";
import { DropTablespaceContext } from "./MySqlPredictParser.js";
import { DropTriggerContext } from "./MySqlPredictParser.js";
import { DropViewContext } from "./MySqlPredictParser.js";
import { DropRoleContext } from "./MySqlPredictParser.js";
import { SetRoleContext } from "./MySqlPredictParser.js";
import { RenameTableContext } from "./MySqlPredictParser.js";
import { RenameTableClauseContext } from "./MySqlPredictParser.js";
import { TruncateTableContext } from "./MySqlPredictParser.js";
import { CallStatementContext } from "./MySqlPredictParser.js";
import { DeleteStatementContext } from "./MySqlPredictParser.js";
import { DoStatementContext } from "./MySqlPredictParser.js";
import { HandlerStatementContext } from "./MySqlPredictParser.js";
import { InsertStatementContext } from "./MySqlPredictParser.js";
import { AsRowAliasContext } from "./MySqlPredictParser.js";
import { SelectOrTableOrValuesContext } from "./MySqlPredictParser.js";
import { InterSectStatementContext } from "./MySqlPredictParser.js";
import { InterSectQueryContext } from "./MySqlPredictParser.js";
import { LoadDataStatementContext } from "./MySqlPredictParser.js";
import { LoadXmlStatementContext } from "./MySqlPredictParser.js";
import { ParenthesizedQueryContext } from "./MySqlPredictParser.js";
import { ReplaceStatementContext } from "./MySqlPredictParser.js";
import { UnionAndLateralSelectContext } from "./MySqlPredictParser.js";
import { SelectExpressionContext } from "./MySqlPredictParser.js";
import { SetOperationsContext } from "./MySqlPredictParser.js";
import { QueryExpressionBodyContext } from "./MySqlPredictParser.js";
import { QueryItemContext } from "./MySqlPredictParser.js";
import { QueryPrimaryContext } from "./MySqlPredictParser.js";
import { UpdateStatementContext } from "./MySqlPredictParser.js";
import { ValuesStatementContext } from "./MySqlPredictParser.js";
import { ParenthesizedQueryExpressionContext } from "./MySqlPredictParser.js";
import { QueryBlockContext } from "./MySqlPredictParser.js";
import { ReplaceStatementValuesOrSelectOrTableContext } from "./MySqlPredictParser.js";
import { RowValuesListContext } from "./MySqlPredictParser.js";
import { SetAssignmentListContext } from "./MySqlPredictParser.js";
import { UpdatedElementContext } from "./MySqlPredictParser.js";
import { AssignmentFieldContext } from "./MySqlPredictParser.js";
import { LockClauseContext } from "./MySqlPredictParser.js";
import { SingleDeleteStatementContext } from "./MySqlPredictParser.js";
import { MultipleDeleteStatementContext } from "./MySqlPredictParser.js";
import { HandlerOpenStatementContext } from "./MySqlPredictParser.js";
import { HandlerReadIndexStatementContext } from "./MySqlPredictParser.js";
import { HandlerReadStatementContext } from "./MySqlPredictParser.js";
import { HandlerCloseStatementContext } from "./MySqlPredictParser.js";
import { ImportTableStatementContext } from "./MySqlPredictParser.js";
import { SingleUpdateStatementContext } from "./MySqlPredictParser.js";
import { MultipleUpdateStatementContext } from "./MySqlPredictParser.js";
import { OrderByClauseContext } from "./MySqlPredictParser.js";
import { OrderByExpressionContext } from "./MySqlPredictParser.js";
import { TableSourcesContext } from "./MySqlPredictParser.js";
import { TableSourceBaseContext } from "./MySqlPredictParser.js";
import { TableSourceNestedContext } from "./MySqlPredictParser.js";
import { TableJsonContext } from "./MySqlPredictParser.js";
import { TableSubQueryTableSourceContext } from "./MySqlPredictParser.js";
import { AtomTableItemContext } from "./MySqlPredictParser.js";
import { SubQueryTableItemContext } from "./MySqlPredictParser.js";
import { TableSourcesItemContext } from "./MySqlPredictParser.js";
import { FullColumnNamesContext } from "./MySqlPredictParser.js";
import { IndexHintContext } from "./MySqlPredictParser.js";
import { IndexHintTypeContext } from "./MySqlPredictParser.js";
import { InnerJoinContext } from "./MySqlPredictParser.js";
import { StraightJoinContext } from "./MySqlPredictParser.js";
import { OuterJoinContext } from "./MySqlPredictParser.js";
import { NaturalJoinContext } from "./MySqlPredictParser.js";
import { JoinSpecContext } from "./MySqlPredictParser.js";
import { QueryExpressionContext } from "./MySqlPredictParser.js";
import { QuerySpecificationContext } from "./MySqlPredictParser.js";
import { UnionStatementContext } from "./MySqlPredictParser.js";
import { LateralStatementContext } from "./MySqlPredictParser.js";
import { JsonTableContext } from "./MySqlPredictParser.js";
import { JsonColumnListContext } from "./MySqlPredictParser.js";
import { JsonColumnContext } from "./MySqlPredictParser.js";
import { JsonOnEmptyContext } from "./MySqlPredictParser.js";
import { JsonOnErrorContext } from "./MySqlPredictParser.js";
import { SelectSpecContext } from "./MySqlPredictParser.js";
import { SelectElementsContext } from "./MySqlPredictParser.js";
import { SelectExpressionElementContext } from "./MySqlPredictParser.js";
import { SelectStarElementContext } from "./MySqlPredictParser.js";
import { SelectColumnElementContext } from "./MySqlPredictParser.js";
import { PredictElementContext } from "./MySqlPredictParser.js";
import { SelectIntoVariablesContext } from "./MySqlPredictParser.js";
import { SelectIntoDumpFileContext } from "./MySqlPredictParser.js";
import { SelectIntoTextFileContext } from "./MySqlPredictParser.js";
import { SelectFieldsIntoContext } from "./MySqlPredictParser.js";
import { SelectLinesIntoContext } from "./MySqlPredictParser.js";
import { FromClauseContext } from "./MySqlPredictParser.js";
import { GroupByClauseContext } from "./MySqlPredictParser.js";
import { HavingClauseContext } from "./MySqlPredictParser.js";
import { WindowClauseContext } from "./MySqlPredictParser.js";
import { GroupByItemContext } from "./MySqlPredictParser.js";
import { LimitClauseContext } from "./MySqlPredictParser.js";
import { LimitClauseAtomContext } from "./MySqlPredictParser.js";
import { StartTransactionContext } from "./MySqlPredictParser.js";
import { BeginWorkContext } from "./MySqlPredictParser.js";
import { CommitWorkContext } from "./MySqlPredictParser.js";
import { RollbackWorkContext } from "./MySqlPredictParser.js";
import { SavepointStatementContext } from "./MySqlPredictParser.js";
import { RollbackStatementContext } from "./MySqlPredictParser.js";
import { ReleaseStatementContext } from "./MySqlPredictParser.js";
import { LockTablesContext } from "./MySqlPredictParser.js";
import { UnlockTablesContext } from "./MySqlPredictParser.js";
import { SetAutocommitStatementContext } from "./MySqlPredictParser.js";
import { SetTransactionStatementContext } from "./MySqlPredictParser.js";
import { TransactionModeContext } from "./MySqlPredictParser.js";
import { LockTableElementContext } from "./MySqlPredictParser.js";
import { LockActionContext } from "./MySqlPredictParser.js";
import { TransactionOptionContext } from "./MySqlPredictParser.js";
import { TransactionLevelContext } from "./MySqlPredictParser.js";
import { ChangeMasterContext } from "./MySqlPredictParser.js";
import { ChangeReplicationFilterContext } from "./MySqlPredictParser.js";
import { ChangeReplicationSourceContext } from "./MySqlPredictParser.js";
import { PurgeBinaryLogsContext } from "./MySqlPredictParser.js";
import { StartSlaveOrReplicaContext } from "./MySqlPredictParser.js";
import { StopSlaveOrReplicaContext } from "./MySqlPredictParser.js";
import { StartGroupReplicationContext } from "./MySqlPredictParser.js";
import { StopGroupReplicationContext } from "./MySqlPredictParser.js";
import { MasterStringOptionContext } from "./MySqlPredictParser.js";
import { MasterDecimalOptionContext } from "./MySqlPredictParser.js";
import { MasterBoolOptionContext } from "./MySqlPredictParser.js";
import { V8AddMasterOptionContext } from "./MySqlPredictParser.js";
import { MasterUidListOptionContext } from "./MySqlPredictParser.js";
import { StringMasterOptionContext } from "./MySqlPredictParser.js";
import { DecimalMasterOptionContext } from "./MySqlPredictParser.js";
import { BoolMasterOptionContext } from "./MySqlPredictParser.js";
import { V8NewMasterOptionContext } from "./MySqlPredictParser.js";
import { SourceStringOptionContext } from "./MySqlPredictParser.js";
import { SourceDecimalOptionContext } from "./MySqlPredictParser.js";
import { SourceBoolOptionContext } from "./MySqlPredictParser.js";
import { SourceOtherOptionContext } from "./MySqlPredictParser.js";
import { SourceUidListOptionContext } from "./MySqlPredictParser.js";
import { StringSourceOptionContext } from "./MySqlPredictParser.js";
import { DecimalSourceOptionContext } from "./MySqlPredictParser.js";
import { BoolSourceOptionContext } from "./MySqlPredictParser.js";
import { OtherSourceOptionContext } from "./MySqlPredictParser.js";
import { ChannelOptionContext } from "./MySqlPredictParser.js";
import { DoDbReplicationContext } from "./MySqlPredictParser.js";
import { IgnoreDbReplicationContext } from "./MySqlPredictParser.js";
import { DoTableReplicationContext } from "./MySqlPredictParser.js";
import { IgnoreTableReplicationContext } from "./MySqlPredictParser.js";
import { WildDoTableReplicationContext } from "./MySqlPredictParser.js";
import { WildIgnoreTableReplicationContext } from "./MySqlPredictParser.js";
import { RewriteDbReplicationContext } from "./MySqlPredictParser.js";
import { TablePairContext } from "./MySqlPredictParser.js";
import { ThreadTypeContext } from "./MySqlPredictParser.js";
import { GtidsUntilOptionContext } from "./MySqlPredictParser.js";
import { MasterLogUntilOptionContext } from "./MySqlPredictParser.js";
import { SourceLogUntilOptionContext } from "./MySqlPredictParser.js";
import { RelayLogUntilOptionContext } from "./MySqlPredictParser.js";
import { SqlGapsUntilOptionContext } from "./MySqlPredictParser.js";
import { UserConnectionOptionContext } from "./MySqlPredictParser.js";
import { PasswordConnectionOptionContext } from "./MySqlPredictParser.js";
import { DefaultAuthConnectionOptionContext } from "./MySqlPredictParser.js";
import { PluginDirConnectionOptionContext } from "./MySqlPredictParser.js";
import { GtuidSetContext } from "./MySqlPredictParser.js";
import { XaStartTransactionContext } from "./MySqlPredictParser.js";
import { XaEndTransactionContext } from "./MySqlPredictParser.js";
import { XaPrepareStatementContext } from "./MySqlPredictParser.js";
import { XaCommitWorkContext } from "./MySqlPredictParser.js";
import { XaRollbackWorkContext } from "./MySqlPredictParser.js";
import { XaRecoverWorkContext } from "./MySqlPredictParser.js";
import { PrepareStatementContext } from "./MySqlPredictParser.js";
import { ExecuteStatementContext } from "./MySqlPredictParser.js";
import { DeallocatePrepareContext } from "./MySqlPredictParser.js";
import { RoutineBodyContext } from "./MySqlPredictParser.js";
import { BlockStatementContext } from "./MySqlPredictParser.js";
import { CaseStatementContext } from "./MySqlPredictParser.js";
import { IfStatementContext } from "./MySqlPredictParser.js";
import { IterateStatementContext } from "./MySqlPredictParser.js";
import { LeaveStatementContext } from "./MySqlPredictParser.js";
import { LoopStatementContext } from "./MySqlPredictParser.js";
import { RepeatStatementContext } from "./MySqlPredictParser.js";
import { ReturnStatementContext } from "./MySqlPredictParser.js";
import { WhileStatementContext } from "./MySqlPredictParser.js";
import { CloseCursorContext } from "./MySqlPredictParser.js";
import { FetchCursorContext } from "./MySqlPredictParser.js";
import { OpenCursorContext } from "./MySqlPredictParser.js";
import { DeclareVariableContext } from "./MySqlPredictParser.js";
import { DeclareConditionContext } from "./MySqlPredictParser.js";
import { DeclareCursorContext } from "./MySqlPredictParser.js";
import { DeclareHandlerContext } from "./MySqlPredictParser.js";
import { HandlerConditionCodeContext } from "./MySqlPredictParser.js";
import { HandlerConditionStateContext } from "./MySqlPredictParser.js";
import { HandlerConditionNameContext } from "./MySqlPredictParser.js";
import { HandlerConditionWarningContext } from "./MySqlPredictParser.js";
import { HandlerConditionNotfoundContext } from "./MySqlPredictParser.js";
import { HandlerConditionExceptionContext } from "./MySqlPredictParser.js";
import { ProcedureSqlStatementContext } from "./MySqlPredictParser.js";
import { CaseAlternativeContext } from "./MySqlPredictParser.js";
import { ElifAlternativeContext } from "./MySqlPredictParser.js";
import { AlterUserContext } from "./MySqlPredictParser.js";
import { CreateUserContext } from "./MySqlPredictParser.js";
import { DropUserContext } from "./MySqlPredictParser.js";
import { GrantStatementContext } from "./MySqlPredictParser.js";
import { RoleOptionContext } from "./MySqlPredictParser.js";
import { GrantProxyContext } from "./MySqlPredictParser.js";
import { AlterResourceGroupContext } from "./MySqlPredictParser.js";
import { CreateResourceGroupContext } from "./MySqlPredictParser.js";
import { DropResourceGroupContext } from "./MySqlPredictParser.js";
import { SetResourceGroupContext } from "./MySqlPredictParser.js";
import { ResourceGroupVcpuSpecContext } from "./MySqlPredictParser.js";
import { RenameUserContext } from "./MySqlPredictParser.js";
import { DetailRevokeContext } from "./MySqlPredictParser.js";
import { ShortRevokeContext } from "./MySqlPredictParser.js";
import { ProxyAndRoleRevokeContext } from "./MySqlPredictParser.js";
import { IgnoreUnknownUserContext } from "./MySqlPredictParser.js";
import { PrivilegeObjectTypeContext } from "./MySqlPredictParser.js";
import { V57Context } from "./MySqlPredictParser.js";
import { V80Context } from "./MySqlPredictParser.js";
import { UserSpecificationContext } from "./MySqlPredictParser.js";
import { AlterUserAuthOptionContext } from "./MySqlPredictParser.js";
import { CreateUserAuthOptionContext } from "./MySqlPredictParser.js";
import { CreateUserInitialAuthOptionContext } from "./MySqlPredictParser.js";
import { HashAuthOptionContext } from "./MySqlPredictParser.js";
import { RandomAuthOptionContext } from "./MySqlPredictParser.js";
import { StringAuthOptionContext } from "./MySqlPredictParser.js";
import { ModuleAuthOptionContext } from "./MySqlPredictParser.js";
import { SimpleAuthOptionContext } from "./MySqlPredictParser.js";
import { AuthOptionClauseContext } from "./MySqlPredictParser.js";
import { ModuleContext } from "./MySqlPredictParser.js";
import { PasswordModuleOptionContext } from "./MySqlPredictParser.js";
import { TlsOptionContext } from "./MySqlPredictParser.js";
import { UserResourceOptionContext } from "./MySqlPredictParser.js";
import { UserPasswordOptionContext } from "./MySqlPredictParser.js";
import { UserLockOptionContext } from "./MySqlPredictParser.js";
import { FactorAuthOptionContext } from "./MySqlPredictParser.js";
import { RegistrationOptionContext } from "./MySqlPredictParser.js";
import { FactorContext } from "./MySqlPredictParser.js";
import { PrivelegeClauseContext } from "./MySqlPredictParser.js";
import { PrivilegeContext } from "./MySqlPredictParser.js";
import { CurrentSchemaPriviLevelContext } from "./MySqlPredictParser.js";
import { GlobalPrivLevelContext } from "./MySqlPredictParser.js";
import { DefiniteSchemaPrivLevelContext } from "./MySqlPredictParser.js";
import { DefiniteFullTablePrivLevelContext } from "./MySqlPredictParser.js";
import { DefiniteFullTablePrivLevel2Context } from "./MySqlPredictParser.js";
import { DefiniteTablePrivLevelContext } from "./MySqlPredictParser.js";
import { RenameUserClauseContext } from "./MySqlPredictParser.js";
import { AnalyzeTableContext } from "./MySqlPredictParser.js";
import { CheckTableContext } from "./MySqlPredictParser.js";
import { ChecksumTableContext } from "./MySqlPredictParser.js";
import { OptimizeTableContext } from "./MySqlPredictParser.js";
import { RepairTableContext } from "./MySqlPredictParser.js";
import { TableActionOptionContext } from "./MySqlPredictParser.js";
import { CheckTableOptionContext } from "./MySqlPredictParser.js";
import { CreateFunctionContext } from "./MySqlPredictParser.js";
import { InstallComponentContext } from "./MySqlPredictParser.js";
import { VariableExprContext } from "./MySqlPredictParser.js";
import { UninstallComponentContext } from "./MySqlPredictParser.js";
import { InstallPluginContext } from "./MySqlPredictParser.js";
import { UninstallPluginContext } from "./MySqlPredictParser.js";
import { CloneStatementContext } from "./MySqlPredictParser.js";
import { SetVariableContext } from "./MySqlPredictParser.js";
import { SetCharsetContext } from "./MySqlPredictParser.js";
import { SetNamesContext } from "./MySqlPredictParser.js";
import { SetPasswordContext } from "./MySqlPredictParser.js";
import { SetTransactionContext } from "./MySqlPredictParser.js";
import { SetAutocommitContext } from "./MySqlPredictParser.js";
import { SetNewValueInsideTriggerContext } from "./MySqlPredictParser.js";
import { ShowMasterLogsContext } from "./MySqlPredictParser.js";
import { ShowLogEventsContext } from "./MySqlPredictParser.js";
import { ShowObjectFilterContext } from "./MySqlPredictParser.js";
import { ShowColumnsContext } from "./MySqlPredictParser.js";
import { ShowCreateDbContext } from "./MySqlPredictParser.js";
import { ShowCreateFullIdObjectContext } from "./MySqlPredictParser.js";
import { ShowCreateFunctionContext } from "./MySqlPredictParser.js";
import { ShowCreateViewContext } from "./MySqlPredictParser.js";
import { ShowCreateTableContext } from "./MySqlPredictParser.js";
import { ShowCreateUserContext } from "./MySqlPredictParser.js";
import { ShowEngineContext } from "./MySqlPredictParser.js";
import { ShowGlobalInfoContext } from "./MySqlPredictParser.js";
import { ShowErrorsContext } from "./MySqlPredictParser.js";
import { ShowCountErrorsContext } from "./MySqlPredictParser.js";
import { ShowSchemaFilterContext } from "./MySqlPredictParser.js";
import { ShowPercedureCodeContext } from "./MySqlPredictParser.js";
import { ShowFunctionCodeContext } from "./MySqlPredictParser.js";
import { ShowGrantsContext } from "./MySqlPredictParser.js";
import { ShowIndexesContext } from "./MySqlPredictParser.js";
import { ShowOpenTablesContext } from "./MySqlPredictParser.js";
import { ShowProfileContext } from "./MySqlPredictParser.js";
import { ShowSlaveStatusContext } from "./MySqlPredictParser.js";
import { ShowReplicasContext } from "./MySqlPredictParser.js";
import { VariableClauseContext } from "./MySqlPredictParser.js";
import { ShowCommonEntityContext } from "./MySqlPredictParser.js";
import { ShowFilterContext } from "./MySqlPredictParser.js";
import { ShowGlobalInfoClauseContext } from "./MySqlPredictParser.js";
import { ShowSchemaEntityContext } from "./MySqlPredictParser.js";
import { ShowProfileTypeContext } from "./MySqlPredictParser.js";
import { BinlogStatementContext } from "./MySqlPredictParser.js";
import { CacheIndexStatementContext } from "./MySqlPredictParser.js";
import { FlushStatementContext } from "./MySqlPredictParser.js";
import { KillStatementContext } from "./MySqlPredictParser.js";
import { LoadIndexIntoCacheContext } from "./MySqlPredictParser.js";
import { ResetStatementContext } from "./MySqlPredictParser.js";
import { ResetOptionContext } from "./MySqlPredictParser.js";
import { ResetPersistContext } from "./MySqlPredictParser.js";
import { ResetAllChannelContext } from "./MySqlPredictParser.js";
import { ReStartStatementContext } from "./MySqlPredictParser.js";
import { ShutdownStatementContext } from "./MySqlPredictParser.js";
import { TableIndexContext } from "./MySqlPredictParser.js";
import { SimpleFlushOptionContext } from "./MySqlPredictParser.js";
import { ChannelFlushOptionContext } from "./MySqlPredictParser.js";
import { TableFlushOptionContext } from "./MySqlPredictParser.js";
import { FlushTableOptionContext } from "./MySqlPredictParser.js";
import { LoadedTableIndexesContext } from "./MySqlPredictParser.js";
import { SimpleDescribeStatementContext } from "./MySqlPredictParser.js";
import { FullDescribeStatementContext } from "./MySqlPredictParser.js";
import { AnalyzeDescribeStatementContext } from "./MySqlPredictParser.js";
import { HelpStatementContext } from "./MySqlPredictParser.js";
import { UseStatementContext } from "./MySqlPredictParser.js";
import { SignalStatementContext } from "./MySqlPredictParser.js";
import { ResignalStatementContext } from "./MySqlPredictParser.js";
import { SignalConditionInformationContext } from "./MySqlPredictParser.js";
import { WithStatementContext } from "./MySqlPredictParser.js";
import { TableStatementContext } from "./MySqlPredictParser.js";
import { DiagnosticsStatementContext } from "./MySqlPredictParser.js";
import { DiagnosticsConditionInformationNameContext } from "./MySqlPredictParser.js";
import { DescribeStatementsContext } from "./MySqlPredictParser.js";
import { DescribeConnectionContext } from "./MySqlPredictParser.js";
import { DatabaseNameCreateContext } from "./MySqlPredictParser.js";
import { DatabaseNameContext } from "./MySqlPredictParser.js";
import { FunctionNameCreateContext } from "./MySqlPredictParser.js";
import { FunctionNameContext } from "./MySqlPredictParser.js";
import { ViewNameCreateContext } from "./MySqlPredictParser.js";
import { ViewNameContext } from "./MySqlPredictParser.js";
import { IndexNameCreateContext } from "./MySqlPredictParser.js";
import { IndexNamesContext } from "./MySqlPredictParser.js";
import { IndexNameContext } from "./MySqlPredictParser.js";
import { GroupNameCreateContext } from "./MySqlPredictParser.js";
import { GroupNameContext } from "./MySqlPredictParser.js";
import { TableNameCreateContext } from "./MySqlPredictParser.js";
import { TableNamesContext } from "./MySqlPredictParser.js";
import { TableNameContext } from "./MySqlPredictParser.js";
import { UserOrRoleNamesContext } from "./MySqlPredictParser.js";
import { UserOrRoleNameContext } from "./MySqlPredictParser.js";
import { ColumnNameCreateContext } from "./MySqlPredictParser.js";
import { ColumnNamesContext } from "./MySqlPredictParser.js";
import { ColumnNameContext } from "./MySqlPredictParser.js";
import { DateVariableContext } from "./MySqlPredictParser.js";
import { TablespaceNameCreateContext } from "./MySqlPredictParser.js";
import { TablespaceNameContext } from "./MySqlPredictParser.js";
import { PartitionNameCreateContext } from "./MySqlPredictParser.js";
import { PartitionNamesContext } from "./MySqlPredictParser.js";
import { PartitionNameContext } from "./MySqlPredictParser.js";
import { IndexColumnNameContext } from "./MySqlPredictParser.js";
import { UserHostPortContext } from "./MySqlPredictParser.js";
import { UserAtHostContext } from "./MySqlPredictParser.js";
import { SimpleUserNameContext } from "./MySqlPredictParser.js";
import { HostNameContext } from "./MySqlPredictParser.js";
import { UserNameContext } from "./MySqlPredictParser.js";
import { MysqlVariableContext } from "./MySqlPredictParser.js";
import { CharsetNameContext } from "./MySqlPredictParser.js";
import { CollationNameContext } from "./MySqlPredictParser.js";
import { EngineNameContext } from "./MySqlPredictParser.js";
import { EngineNameBaseContext } from "./MySqlPredictParser.js";
import { UuidSetContext } from "./MySqlPredictParser.js";
import { XidContext } from "./MySqlPredictParser.js";
import { XuidStringIdContext } from "./MySqlPredictParser.js";
import { FullIdContext } from "./MySqlPredictParser.js";
import { UidListContext } from "./MySqlPredictParser.js";
import { UidContext } from "./MySqlPredictParser.js";
import { SimpleIdContext } from "./MySqlPredictParser.js";
import { DottedIdContext } from "./MySqlPredictParser.js";
import { DecimalLiteralContext } from "./MySqlPredictParser.js";
import { FileSizeLiteralContext } from "./MySqlPredictParser.js";
import { StringLiteralContext } from "./MySqlPredictParser.js";
import { BooleanLiteralContext } from "./MySqlPredictParser.js";
import { HexadecimalLiteralContext } from "./MySqlPredictParser.js";
import { NullNotnullContext } from "./MySqlPredictParser.js";
import { ConstantContext } from "./MySqlPredictParser.js";
import { StringDataTypeContext } from "./MySqlPredictParser.js";
import { NationalVaryingStringDataTypeContext } from "./MySqlPredictParser.js";
import { NationalStringDataTypeContext } from "./MySqlPredictParser.js";
import { DimensionDataTypeContext } from "./MySqlPredictParser.js";
import { SimpleDataTypeContext } from "./MySqlPredictParser.js";
import { CollectionDataTypeContext } from "./MySqlPredictParser.js";
import { SpatialDataTypeContext } from "./MySqlPredictParser.js";
import { LongVarcharDataTypeContext } from "./MySqlPredictParser.js";
import { LongVarbinaryDataTypeContext } from "./MySqlPredictParser.js";
import { CollectionOptionsContext } from "./MySqlPredictParser.js";
import { ConvertedDataTypeContext } from "./MySqlPredictParser.js";
import { LengthOneDimensionContext } from "./MySqlPredictParser.js";
import { LengthTwoDimensionContext } from "./MySqlPredictParser.js";
import { LengthTwoOptionalDimensionContext } from "./MySqlPredictParser.js";
import { IndexColumnNamesContext } from "./MySqlPredictParser.js";
import { ExpressionsContext } from "./MySqlPredictParser.js";
import { ValuesOrValueListContext } from "./MySqlPredictParser.js";
import { ExpressionsWithDefaultsContext } from "./MySqlPredictParser.js";
import { ExpressionOrDefaultContext } from "./MySqlPredictParser.js";
import { ConstantsContext } from "./MySqlPredictParser.js";
import { SimpleStringsContext } from "./MySqlPredictParser.js";
import { UserVariablesContext } from "./MySqlPredictParser.js";
import { DefaultValueContext } from "./MySqlPredictParser.js";
import { CurrentTimestampContext } from "./MySqlPredictParser.js";
import { IfExistsContext } from "./MySqlPredictParser.js";
import { IfNotExistsContext } from "./MySqlPredictParser.js";
import { OrReplaceContext } from "./MySqlPredictParser.js";
import { SpecificFunctionCallContext } from "./MySqlPredictParser.js";
import { AggregateFunctionCallContext } from "./MySqlPredictParser.js";
import { NonAggregateFunctionCallContext } from "./MySqlPredictParser.js";
import { ScalarFunctionCallContext } from "./MySqlPredictParser.js";
import { UdfFunctionCallContext } from "./MySqlPredictParser.js";
import { PasswordFunctionCallContext } from "./MySqlPredictParser.js";
import { CastExpressionContext } from "./MySqlPredictParser.js";
import { SimpleFunctionCallContext } from "./MySqlPredictParser.js";
import { CurrentUserContext } from "./MySqlPredictParser.js";
import { DataTypeFunctionCallContext } from "./MySqlPredictParser.js";
import { ValuesFunctionCallContext } from "./MySqlPredictParser.js";
import { CaseFunctionCallContext } from "./MySqlPredictParser.js";
import { CaseExpressionFunctionCallContext } from "./MySqlPredictParser.js";
import { CharFunctionCallContext } from "./MySqlPredictParser.js";
import { PositionFunctionCallContext } from "./MySqlPredictParser.js";
import { SubstrFunctionCallContext } from "./MySqlPredictParser.js";
import { TrimFunctionCallContext } from "./MySqlPredictParser.js";
import { WeightFunctionCallContext } from "./MySqlPredictParser.js";
import { ExtractFunctionCallContext } from "./MySqlPredictParser.js";
import { GetFormatFunctionCallContext } from "./MySqlPredictParser.js";
import { JsonValueFunctionCallContext } from "./MySqlPredictParser.js";
import { CaseFuncAlternativeContext } from "./MySqlPredictParser.js";
import { LevelWeightListContext } from "./MySqlPredictParser.js";
import { LevelWeightRangeContext } from "./MySqlPredictParser.js";
import { LevelInWeightListElementContext } from "./MySqlPredictParser.js";
import { AggregateWindowedFunctionContext } from "./MySqlPredictParser.js";
import { NonAggregateWindowedFunctionContext } from "./MySqlPredictParser.js";
import { OverClauseContext } from "./MySqlPredictParser.js";
import { WindowSpecContext } from "./MySqlPredictParser.js";
import { WindowNameContext } from "./MySqlPredictParser.js";
import { FrameClauseContext } from "./MySqlPredictParser.js";
import { FrameUnitsContext } from "./MySqlPredictParser.js";
import { FrameExtentContext } from "./MySqlPredictParser.js";
import { FrameBetweenContext } from "./MySqlPredictParser.js";
import { FrameRangeContext } from "./MySqlPredictParser.js";
import { PartitionClauseContext } from "./MySqlPredictParser.js";
import { ScalarFunctionNameContext } from "./MySqlPredictParser.js";
import { PasswordFunctionClauseContext } from "./MySqlPredictParser.js";
import { FunctionArgsContext } from "./MySqlPredictParser.js";
import { FunctionArgContext } from "./MySqlPredictParser.js";
import { IsExpressionContext } from "./MySqlPredictParser.js";
import { NotExpressionContext } from "./MySqlPredictParser.js";
import { LogicalExpressionContext } from "./MySqlPredictParser.js";
import { PredicateExpressionContext } from "./MySqlPredictParser.js";
import { SoundsLikePredicateContext } from "./MySqlPredictParser.js";
import { ExpressionAtomPredicateContext } from "./MySqlPredictParser.js";
import { JsonMemberOfPredicateContext } from "./MySqlPredictParser.js";
import { BinaryComparisonPredicateContext } from "./MySqlPredictParser.js";
import { InPredicateContext } from "./MySqlPredictParser.js";
import { BetweenPredicateContext } from "./MySqlPredictParser.js";
import { IsNullPredicateContext } from "./MySqlPredictParser.js";
import { LikePredicateContext } from "./MySqlPredictParser.js";
import { RegexpPredicateContext } from "./MySqlPredictParser.js";
import { UnaryExpressionAtomContext } from "./MySqlPredictParser.js";
import { CollateExpressionAtomContext } from "./MySqlPredictParser.js";
import { ColumnNameExpressionAtomContext } from "./MySqlPredictParser.js";
import { VariableAssignExpressionAtomContext } from "./MySqlPredictParser.js";
import { MysqlVariableExpressionAtomContext } from "./MySqlPredictParser.js";
import { NestedExpressionAtomContext } from "./MySqlPredictParser.js";
import { NestedRowExpressionAtomContext } from "./MySqlPredictParser.js";
import { MathExpressionAtomContext } from "./MySqlPredictParser.js";
import { ExistsExpressionAtomContext } from "./MySqlPredictParser.js";
import { IntervalExpressionAtomContext } from "./MySqlPredictParser.js";
import { JsonExpressionAtomContext } from "./MySqlPredictParser.js";
import { SubqueryExpressionAtomContext } from "./MySqlPredictParser.js";
import { ConstantExpressionAtomContext } from "./MySqlPredictParser.js";
import { FunctionCallExpressionAtomContext } from "./MySqlPredictParser.js";
import { BinaryExpressionAtomContext } from "./MySqlPredictParser.js";
import { BitExpressionAtomContext } from "./MySqlPredictParser.js";
import { UnaryOperatorContext } from "./MySqlPredictParser.js";
import { ComparisonOperatorContext } from "./MySqlPredictParser.js";
import { ComparisonBaseContext } from "./MySqlPredictParser.js";
import { LogicalOperatorContext } from "./MySqlPredictParser.js";
import { BitOperatorContext } from "./MySqlPredictParser.js";
import { MathOperatorContext } from "./MySqlPredictParser.js";
import { JsonOperatorContext } from "./MySqlPredictParser.js";
import { CharsetNameBaseContext } from "./MySqlPredictParser.js";
import { TransactionLevelBaseContext } from "./MySqlPredictParser.js";
import { PrivilegesBaseContext } from "./MySqlPredictParser.js";
import { IntervalTypeBaseContext } from "./MySqlPredictParser.js";
import { DataTypeBaseContext } from "./MySqlPredictParser.js";
import { KeywordsCanBeIdContext } from "./MySqlPredictParser.js";
import { FunctionNameBaseContext } from "./MySqlPredictParser.js";


/**
 * This interface defines a complete listener for a parse tree produced by
 * `MySqlPredictParser`.
 */
export class MySqlPredictParserListener implements ParseTreeListener {
    /**
     * Enter a parse tree produced by `MySqlPredictParser.program`.
     * @param ctx the parse tree
     */
    enterProgram?: (ctx: ProgramContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.program`.
     * @param ctx the parse tree
     */
    exitProgram?: (ctx: ProgramContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.singleStatement`.
     * @param ctx the parse tree
     */
    enterSingleStatement?: (ctx: SingleStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.singleStatement`.
     * @param ctx the parse tree
     */
    exitSingleStatement?: (ctx: SingleStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.semiSqlStatement`.
     * @param ctx the parse tree
     */
    enterSemiSqlStatement?: (ctx: SemiSqlStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.semiSqlStatement`.
     * @param ctx the parse tree
     */
    exitSemiSqlStatement?: (ctx: SemiSqlStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.sqlStatement`.
     * @param ctx the parse tree
     */
    enterSqlStatement?: (ctx: SqlStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.sqlStatement`.
     * @param ctx the parse tree
     */
    exitSqlStatement?: (ctx: SqlStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.emptyStatement_`.
     * @param ctx the parse tree
     */
    enterEmptyStatement_?: (ctx: EmptyStatement_Context) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.emptyStatement_`.
     * @param ctx the parse tree
     */
    exitEmptyStatement_?: (ctx: EmptyStatement_Context) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.ddlStatement`.
     * @param ctx the parse tree
     */
    enterDdlStatement?: (ctx: DdlStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.ddlStatement`.
     * @param ctx the parse tree
     */
    exitDdlStatement?: (ctx: DdlStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dmlStatement`.
     * @param ctx the parse tree
     */
    enterDmlStatement?: (ctx: DmlStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dmlStatement`.
     * @param ctx the parse tree
     */
    exitDmlStatement?: (ctx: DmlStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.transactionStatement`.
     * @param ctx the parse tree
     */
    enterTransactionStatement?: (ctx: TransactionStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.transactionStatement`.
     * @param ctx the parse tree
     */
    exitTransactionStatement?: (ctx: TransactionStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.replicationStatement`.
     * @param ctx the parse tree
     */
    enterReplicationStatement?: (ctx: ReplicationStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.replicationStatement`.
     * @param ctx the parse tree
     */
    exitReplicationStatement?: (ctx: ReplicationStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.preparedStatement`.
     * @param ctx the parse tree
     */
    enterPreparedStatement?: (ctx: PreparedStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.preparedStatement`.
     * @param ctx the parse tree
     */
    exitPreparedStatement?: (ctx: PreparedStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.compoundStatement`.
     * @param ctx the parse tree
     */
    enterCompoundStatement?: (ctx: CompoundStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.compoundStatement`.
     * @param ctx the parse tree
     */
    exitCompoundStatement?: (ctx: CompoundStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.administrationStatement`.
     * @param ctx the parse tree
     */
    enterAdministrationStatement?: (ctx: AdministrationStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.administrationStatement`.
     * @param ctx the parse tree
     */
    exitAdministrationStatement?: (ctx: AdministrationStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.utilityStatement`.
     * @param ctx the parse tree
     */
    enterUtilityStatement?: (ctx: UtilityStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.utilityStatement`.
     * @param ctx the parse tree
     */
    exitUtilityStatement?: (ctx: UtilityStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createDatabase`.
     * @param ctx the parse tree
     */
    enterCreateDatabase?: (ctx: CreateDatabaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createDatabase`.
     * @param ctx the parse tree
     */
    exitCreateDatabase?: (ctx: CreateDatabaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createEvent`.
     * @param ctx the parse tree
     */
    enterCreateEvent?: (ctx: CreateEventContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createEvent`.
     * @param ctx the parse tree
     */
    exitCreateEvent?: (ctx: CreateEventContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createIndex`.
     * @param ctx the parse tree
     */
    enterCreateIndex?: (ctx: CreateIndexContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createIndex`.
     * @param ctx the parse tree
     */
    exitCreateIndex?: (ctx: CreateIndexContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createLogfileGroup`.
     * @param ctx the parse tree
     */
    enterCreateLogfileGroup?: (ctx: CreateLogfileGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createLogfileGroup`.
     * @param ctx the parse tree
     */
    exitCreateLogfileGroup?: (ctx: CreateLogfileGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createProcedure`.
     * @param ctx the parse tree
     */
    enterCreateProcedure?: (ctx: CreateProcedureContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createProcedure`.
     * @param ctx the parse tree
     */
    exitCreateProcedure?: (ctx: CreateProcedureContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createRole`.
     * @param ctx the parse tree
     */
    enterCreateRole?: (ctx: CreateRoleContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createRole`.
     * @param ctx the parse tree
     */
    exitCreateRole?: (ctx: CreateRoleContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createServer`.
     * @param ctx the parse tree
     */
    enterCreateServer?: (ctx: CreateServerContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createServer`.
     * @param ctx the parse tree
     */
    exitCreateServer?: (ctx: CreateServerContext) => void;
    /**
     * Enter a parse tree produced by the `queryCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     */
    enterQueryCreateTable?: (ctx: QueryCreateTableContext) => void;
    /**
     * Exit a parse tree produced by the `queryCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     */
    exitQueryCreateTable?: (ctx: QueryCreateTableContext) => void;
    /**
     * Enter a parse tree produced by the `copyCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     */
    enterCopyCreateTable?: (ctx: CopyCreateTableContext) => void;
    /**
     * Exit a parse tree produced by the `copyCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     */
    exitCopyCreateTable?: (ctx: CopyCreateTableContext) => void;
    /**
     * Enter a parse tree produced by the `columnCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     */
    enterColumnCreateTable?: (ctx: ColumnCreateTableContext) => void;
    /**
     * Exit a parse tree produced by the `columnCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     */
    exitColumnCreateTable?: (ctx: ColumnCreateTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createTablespaceInnodb`.
     * @param ctx the parse tree
     */
    enterCreateTablespaceInnodb?: (ctx: CreateTablespaceInnodbContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createTablespaceInnodb`.
     * @param ctx the parse tree
     */
    exitCreateTablespaceInnodb?: (ctx: CreateTablespaceInnodbContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createTablespaceNdb`.
     * @param ctx the parse tree
     */
    enterCreateTablespaceNdb?: (ctx: CreateTablespaceNdbContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createTablespaceNdb`.
     * @param ctx the parse tree
     */
    exitCreateTablespaceNdb?: (ctx: CreateTablespaceNdbContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createTrigger`.
     * @param ctx the parse tree
     */
    enterCreateTrigger?: (ctx: CreateTriggerContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createTrigger`.
     * @param ctx the parse tree
     */
    exitCreateTrigger?: (ctx: CreateTriggerContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.withClause`.
     * @param ctx the parse tree
     */
    enterWithClause?: (ctx: WithClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.withClause`.
     * @param ctx the parse tree
     */
    exitWithClause?: (ctx: WithClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.commonTableExpressions`.
     * @param ctx the parse tree
     */
    enterCommonTableExpressions?: (ctx: CommonTableExpressionsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.commonTableExpressions`.
     * @param ctx the parse tree
     */
    exitCommonTableExpressions?: (ctx: CommonTableExpressionsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createView`.
     * @param ctx the parse tree
     */
    enterCreateView?: (ctx: CreateViewContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createView`.
     * @param ctx the parse tree
     */
    exitCreateView?: (ctx: CreateViewContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createDatabaseOption`.
     * @param ctx the parse tree
     */
    enterCreateDatabaseOption?: (ctx: CreateDatabaseOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createDatabaseOption`.
     * @param ctx the parse tree
     */
    exitCreateDatabaseOption?: (ctx: CreateDatabaseOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.charSet`.
     * @param ctx the parse tree
     */
    enterCharSet?: (ctx: CharSetContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.charSet`.
     * @param ctx the parse tree
     */
    exitCharSet?: (ctx: CharSetContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.currentUserExpression`.
     * @param ctx the parse tree
     */
    enterCurrentUserExpression?: (ctx: CurrentUserExpressionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.currentUserExpression`.
     * @param ctx the parse tree
     */
    exitCurrentUserExpression?: (ctx: CurrentUserExpressionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.ownerStatement`.
     * @param ctx the parse tree
     */
    enterOwnerStatement?: (ctx: OwnerStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.ownerStatement`.
     * @param ctx the parse tree
     */
    exitOwnerStatement?: (ctx: OwnerStatementContext) => void;
    /**
     * Enter a parse tree produced by the `preciseSchedule`
     * labeled alternative in `MySqlPredictParser.scheduleExpression`.
     * @param ctx the parse tree
     */
    enterPreciseSchedule?: (ctx: PreciseScheduleContext) => void;
    /**
     * Exit a parse tree produced by the `preciseSchedule`
     * labeled alternative in `MySqlPredictParser.scheduleExpression`.
     * @param ctx the parse tree
     */
    exitPreciseSchedule?: (ctx: PreciseScheduleContext) => void;
    /**
     * Enter a parse tree produced by the `intervalSchedule`
     * labeled alternative in `MySqlPredictParser.scheduleExpression`.
     * @param ctx the parse tree
     */
    enterIntervalSchedule?: (ctx: IntervalScheduleContext) => void;
    /**
     * Exit a parse tree produced by the `intervalSchedule`
     * labeled alternative in `MySqlPredictParser.scheduleExpression`.
     * @param ctx the parse tree
     */
    exitIntervalSchedule?: (ctx: IntervalScheduleContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.timestampValue`.
     * @param ctx the parse tree
     */
    enterTimestampValue?: (ctx: TimestampValueContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.timestampValue`.
     * @param ctx the parse tree
     */
    exitTimestampValue?: (ctx: TimestampValueContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.intervalExpr`.
     * @param ctx the parse tree
     */
    enterIntervalExpr?: (ctx: IntervalExprContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.intervalExpr`.
     * @param ctx the parse tree
     */
    exitIntervalExpr?: (ctx: IntervalExprContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.intervalType`.
     * @param ctx the parse tree
     */
    enterIntervalType?: (ctx: IntervalTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.intervalType`.
     * @param ctx the parse tree
     */
    exitIntervalType?: (ctx: IntervalTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.enableType`.
     * @param ctx the parse tree
     */
    enterEnableType?: (ctx: EnableTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.enableType`.
     * @param ctx the parse tree
     */
    exitEnableType?: (ctx: EnableTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexType`.
     * @param ctx the parse tree
     */
    enterIndexType?: (ctx: IndexTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexType`.
     * @param ctx the parse tree
     */
    exitIndexType?: (ctx: IndexTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexOption`.
     * @param ctx the parse tree
     */
    enterIndexOption?: (ctx: IndexOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexOption`.
     * @param ctx the parse tree
     */
    exitIndexOption?: (ctx: IndexOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.procedureParameter`.
     * @param ctx the parse tree
     */
    enterProcedureParameter?: (ctx: ProcedureParameterContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.procedureParameter`.
     * @param ctx the parse tree
     */
    exitProcedureParameter?: (ctx: ProcedureParameterContext) => void;
    /**
     * Enter a parse tree produced by the `routineComment`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    enterRoutineComment?: (ctx: RoutineCommentContext) => void;
    /**
     * Exit a parse tree produced by the `routineComment`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    exitRoutineComment?: (ctx: RoutineCommentContext) => void;
    /**
     * Enter a parse tree produced by the `routineLanguage`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    enterRoutineLanguage?: (ctx: RoutineLanguageContext) => void;
    /**
     * Exit a parse tree produced by the `routineLanguage`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    exitRoutineLanguage?: (ctx: RoutineLanguageContext) => void;
    /**
     * Enter a parse tree produced by the `routineBehavior`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    enterRoutineBehavior?: (ctx: RoutineBehaviorContext) => void;
    /**
     * Exit a parse tree produced by the `routineBehavior`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    exitRoutineBehavior?: (ctx: RoutineBehaviorContext) => void;
    /**
     * Enter a parse tree produced by the `routineData`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    enterRoutineData?: (ctx: RoutineDataContext) => void;
    /**
     * Exit a parse tree produced by the `routineData`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    exitRoutineData?: (ctx: RoutineDataContext) => void;
    /**
     * Enter a parse tree produced by the `routineSecurity`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    enterRoutineSecurity?: (ctx: RoutineSecurityContext) => void;
    /**
     * Exit a parse tree produced by the `routineSecurity`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     */
    exitRoutineSecurity?: (ctx: RoutineSecurityContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.serverOption`.
     * @param ctx the parse tree
     */
    enterServerOption?: (ctx: ServerOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.serverOption`.
     * @param ctx the parse tree
     */
    exitServerOption?: (ctx: ServerOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createDefinitions`.
     * @param ctx the parse tree
     */
    enterCreateDefinitions?: (ctx: CreateDefinitionsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createDefinitions`.
     * @param ctx the parse tree
     */
    exitCreateDefinitions?: (ctx: CreateDefinitionsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createDefinition`.
     * @param ctx the parse tree
     */
    enterCreateDefinition?: (ctx: CreateDefinitionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createDefinition`.
     * @param ctx the parse tree
     */
    exitCreateDefinition?: (ctx: CreateDefinitionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.checkConstraintDefinition`.
     * @param ctx the parse tree
     */
    enterCheckConstraintDefinition?: (ctx: CheckConstraintDefinitionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.checkConstraintDefinition`.
     * @param ctx the parse tree
     */
    exitCheckConstraintDefinition?: (ctx: CheckConstraintDefinitionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.constraintSymbol`.
     * @param ctx the parse tree
     */
    enterConstraintSymbol?: (ctx: ConstraintSymbolContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.constraintSymbol`.
     * @param ctx the parse tree
     */
    exitConstraintSymbol?: (ctx: ConstraintSymbolContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.columnDefinition`.
     * @param ctx the parse tree
     */
    enterColumnDefinition?: (ctx: ColumnDefinitionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.columnDefinition`.
     * @param ctx the parse tree
     */
    exitColumnDefinition?: (ctx: ColumnDefinitionContext) => void;
    /**
     * Enter a parse tree produced by the `nullColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterNullColumnConstraint?: (ctx: NullColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `nullColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitNullColumnConstraint?: (ctx: NullColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `defaultColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterDefaultColumnConstraint?: (ctx: DefaultColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `defaultColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitDefaultColumnConstraint?: (ctx: DefaultColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `visibilityColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterVisibilityColumnConstraint?: (ctx: VisibilityColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `visibilityColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitVisibilityColumnConstraint?: (ctx: VisibilityColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `invisibilityColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterInvisibilityColumnConstraint?: (ctx: InvisibilityColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `invisibilityColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitInvisibilityColumnConstraint?: (ctx: InvisibilityColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `autoIncrementColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterAutoIncrementColumnConstraint?: (ctx: AutoIncrementColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `autoIncrementColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitAutoIncrementColumnConstraint?: (ctx: AutoIncrementColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `primaryKeyColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterPrimaryKeyColumnConstraint?: (ctx: PrimaryKeyColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `primaryKeyColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitPrimaryKeyColumnConstraint?: (ctx: PrimaryKeyColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `uniqueKeyColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterUniqueKeyColumnConstraint?: (ctx: UniqueKeyColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `uniqueKeyColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitUniqueKeyColumnConstraint?: (ctx: UniqueKeyColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `commentColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterCommentColumnConstraint?: (ctx: CommentColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `commentColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitCommentColumnConstraint?: (ctx: CommentColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `formatColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterFormatColumnConstraint?: (ctx: FormatColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `formatColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitFormatColumnConstraint?: (ctx: FormatColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `storageColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterStorageColumnConstraint?: (ctx: StorageColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `storageColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitStorageColumnConstraint?: (ctx: StorageColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `referenceColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterReferenceColumnConstraint?: (ctx: ReferenceColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `referenceColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitReferenceColumnConstraint?: (ctx: ReferenceColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `collateColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterCollateColumnConstraint?: (ctx: CollateColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `collateColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitCollateColumnConstraint?: (ctx: CollateColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `generatedColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterGeneratedColumnConstraint?: (ctx: GeneratedColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `generatedColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitGeneratedColumnConstraint?: (ctx: GeneratedColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `serialDefaultColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterSerialDefaultColumnConstraint?: (ctx: SerialDefaultColumnConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `serialDefaultColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitSerialDefaultColumnConstraint?: (ctx: SerialDefaultColumnConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `checkExpr`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    enterCheckExpr?: (ctx: CheckExprContext) => void;
    /**
     * Exit a parse tree produced by the `checkExpr`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     */
    exitCheckExpr?: (ctx: CheckExprContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.referenceDefinition`.
     * @param ctx the parse tree
     */
    enterReferenceDefinition?: (ctx: ReferenceDefinitionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.referenceDefinition`.
     * @param ctx the parse tree
     */
    exitReferenceDefinition?: (ctx: ReferenceDefinitionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.referenceAction`.
     * @param ctx the parse tree
     */
    enterReferenceAction?: (ctx: ReferenceActionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.referenceAction`.
     * @param ctx the parse tree
     */
    exitReferenceAction?: (ctx: ReferenceActionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.referenceControlType`.
     * @param ctx the parse tree
     */
    enterReferenceControlType?: (ctx: ReferenceControlTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.referenceControlType`.
     * @param ctx the parse tree
     */
    exitReferenceControlType?: (ctx: ReferenceControlTypeContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionEngine`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionEngine?: (ctx: TableOptionEngineContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionEngine`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionEngine?: (ctx: TableOptionEngineContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionEngineAttribute`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionEngineAttribute?: (ctx: TableOptionEngineAttributeContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionEngineAttribute`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionEngineAttribute?: (ctx: TableOptionEngineAttributeContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionAutoextendSize`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionAutoextendSize?: (ctx: TableOptionAutoextendSizeContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionAutoextendSize`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionAutoextendSize?: (ctx: TableOptionAutoextendSizeContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionAutoIncrement`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionAutoIncrement?: (ctx: TableOptionAutoIncrementContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionAutoIncrement`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionAutoIncrement?: (ctx: TableOptionAutoIncrementContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionAverage`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionAverage?: (ctx: TableOptionAverageContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionAverage`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionAverage?: (ctx: TableOptionAverageContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionCharset`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionCharset?: (ctx: TableOptionCharsetContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionCharset`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionCharset?: (ctx: TableOptionCharsetContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionChecksum`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionChecksum?: (ctx: TableOptionChecksumContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionChecksum`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionChecksum?: (ctx: TableOptionChecksumContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionCollate`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionCollate?: (ctx: TableOptionCollateContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionCollate`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionCollate?: (ctx: TableOptionCollateContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionComment`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionComment?: (ctx: TableOptionCommentContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionComment`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionComment?: (ctx: TableOptionCommentContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionCompression`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionCompression?: (ctx: TableOptionCompressionContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionCompression`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionCompression?: (ctx: TableOptionCompressionContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionConnection`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionConnection?: (ctx: TableOptionConnectionContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionConnection`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionConnection?: (ctx: TableOptionConnectionContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionDataDirectory`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionDataDirectory?: (ctx: TableOptionDataDirectoryContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionDataDirectory`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionDataDirectory?: (ctx: TableOptionDataDirectoryContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionDelay`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionDelay?: (ctx: TableOptionDelayContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionDelay`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionDelay?: (ctx: TableOptionDelayContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionEncryption`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionEncryption?: (ctx: TableOptionEncryptionContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionEncryption`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionEncryption?: (ctx: TableOptionEncryptionContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionPageCompressed`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionPageCompressed?: (ctx: TableOptionPageCompressedContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionPageCompressed`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionPageCompressed?: (ctx: TableOptionPageCompressedContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionPageCompressionLevel`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionPageCompressionLevel?: (ctx: TableOptionPageCompressionLevelContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionPageCompressionLevel`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionPageCompressionLevel?: (ctx: TableOptionPageCompressionLevelContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionEncryptionKeyId`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionEncryptionKeyId?: (ctx: TableOptionEncryptionKeyIdContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionEncryptionKeyId`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionEncryptionKeyId?: (ctx: TableOptionEncryptionKeyIdContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionIndexDirectory`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionIndexDirectory?: (ctx: TableOptionIndexDirectoryContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionIndexDirectory`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionIndexDirectory?: (ctx: TableOptionIndexDirectoryContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionInsertMethod`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionInsertMethod?: (ctx: TableOptionInsertMethodContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionInsertMethod`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionInsertMethod?: (ctx: TableOptionInsertMethodContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionKeyBlockSize`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionKeyBlockSize?: (ctx: TableOptionKeyBlockSizeContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionKeyBlockSize`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionKeyBlockSize?: (ctx: TableOptionKeyBlockSizeContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionMaxRows`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionMaxRows?: (ctx: TableOptionMaxRowsContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionMaxRows`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionMaxRows?: (ctx: TableOptionMaxRowsContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionMinRows`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionMinRows?: (ctx: TableOptionMinRowsContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionMinRows`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionMinRows?: (ctx: TableOptionMinRowsContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionPackKeys`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionPackKeys?: (ctx: TableOptionPackKeysContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionPackKeys`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionPackKeys?: (ctx: TableOptionPackKeysContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionPassword`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionPassword?: (ctx: TableOptionPasswordContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionPassword`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionPassword?: (ctx: TableOptionPasswordContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionRowFormat`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionRowFormat?: (ctx: TableOptionRowFormatContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionRowFormat`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionRowFormat?: (ctx: TableOptionRowFormatContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionStartTransaction`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionStartTransaction?: (ctx: TableOptionStartTransactionContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionStartTransaction`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionStartTransaction?: (ctx: TableOptionStartTransactionContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionSecondaryEngineAttribute`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionSecondaryEngineAttribute?: (ctx: TableOptionSecondaryEngineAttributeContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionSecondaryEngineAttribute`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionSecondaryEngineAttribute?: (ctx: TableOptionSecondaryEngineAttributeContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionRecalculation`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionRecalculation?: (ctx: TableOptionRecalculationContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionRecalculation`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionRecalculation?: (ctx: TableOptionRecalculationContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionPersistent`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionPersistent?: (ctx: TableOptionPersistentContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionPersistent`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionPersistent?: (ctx: TableOptionPersistentContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionSamplePage`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionSamplePage?: (ctx: TableOptionSamplePageContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionSamplePage`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionSamplePage?: (ctx: TableOptionSamplePageContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionTablespace`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionTablespace?: (ctx: TableOptionTablespaceContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionTablespace`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionTablespace?: (ctx: TableOptionTablespaceContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionTableType`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionTableType?: (ctx: TableOptionTableTypeContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionTableType`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionTableType?: (ctx: TableOptionTableTypeContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionTransactional`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionTransactional?: (ctx: TableOptionTransactionalContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionTransactional`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionTransactional?: (ctx: TableOptionTransactionalContext) => void;
    /**
     * Enter a parse tree produced by the `tableOptionUnion`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    enterTableOptionUnion?: (ctx: TableOptionUnionContext) => void;
    /**
     * Exit a parse tree produced by the `tableOptionUnion`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     */
    exitTableOptionUnion?: (ctx: TableOptionUnionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableType`.
     * @param ctx the parse tree
     */
    enterTableType?: (ctx: TableTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableType`.
     * @param ctx the parse tree
     */
    exitTableType?: (ctx: TableTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tablespaceStorage`.
     * @param ctx the parse tree
     */
    enterTablespaceStorage?: (ctx: TablespaceStorageContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tablespaceStorage`.
     * @param ctx the parse tree
     */
    exitTablespaceStorage?: (ctx: TablespaceStorageContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionDefinitions`.
     * @param ctx the parse tree
     */
    enterPartitionDefinitions?: (ctx: PartitionDefinitionsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionDefinitions`.
     * @param ctx the parse tree
     */
    exitPartitionDefinitions?: (ctx: PartitionDefinitionsContext) => void;
    /**
     * Enter a parse tree produced by the `partitionFunctionHash`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionFunctionHash?: (ctx: PartitionFunctionHashContext) => void;
    /**
     * Exit a parse tree produced by the `partitionFunctionHash`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionFunctionHash?: (ctx: PartitionFunctionHashContext) => void;
    /**
     * Enter a parse tree produced by the `partitionFunctionKey`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionFunctionKey?: (ctx: PartitionFunctionKeyContext) => void;
    /**
     * Exit a parse tree produced by the `partitionFunctionKey`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionFunctionKey?: (ctx: PartitionFunctionKeyContext) => void;
    /**
     * Enter a parse tree produced by the `partitionFunctionRange`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionFunctionRange?: (ctx: PartitionFunctionRangeContext) => void;
    /**
     * Exit a parse tree produced by the `partitionFunctionRange`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionFunctionRange?: (ctx: PartitionFunctionRangeContext) => void;
    /**
     * Enter a parse tree produced by the `partitionFunctionList`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionFunctionList?: (ctx: PartitionFunctionListContext) => void;
    /**
     * Exit a parse tree produced by the `partitionFunctionList`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionFunctionList?: (ctx: PartitionFunctionListContext) => void;
    /**
     * Enter a parse tree produced by the `subPartitionFunctionHash`
     * labeled alternative in `MySqlPredictParser.subpartitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    enterSubPartitionFunctionHash?: (ctx: SubPartitionFunctionHashContext) => void;
    /**
     * Exit a parse tree produced by the `subPartitionFunctionHash`
     * labeled alternative in `MySqlPredictParser.subpartitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    exitSubPartitionFunctionHash?: (ctx: SubPartitionFunctionHashContext) => void;
    /**
     * Enter a parse tree produced by the `subPartitionFunctionKey`
     * labeled alternative in `MySqlPredictParser.subpartitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    enterSubPartitionFunctionKey?: (ctx: SubPartitionFunctionKeyContext) => void;
    /**
     * Exit a parse tree produced by the `subPartitionFunctionKey`
     * labeled alternative in `MySqlPredictParser.subpartitionFunctionDefinition`.
     * @param ctx the parse tree
     */
    exitSubPartitionFunctionKey?: (ctx: SubPartitionFunctionKeyContext) => void;
    /**
     * Enter a parse tree produced by the `partitionComparison`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionComparison?: (ctx: PartitionComparisonContext) => void;
    /**
     * Exit a parse tree produced by the `partitionComparison`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionComparison?: (ctx: PartitionComparisonContext) => void;
    /**
     * Enter a parse tree produced by the `partitionListAtom`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionListAtom?: (ctx: PartitionListAtomContext) => void;
    /**
     * Exit a parse tree produced by the `partitionListAtom`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionListAtom?: (ctx: PartitionListAtomContext) => void;
    /**
     * Enter a parse tree produced by the `partitionListVector`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionListVector?: (ctx: PartitionListVectorContext) => void;
    /**
     * Exit a parse tree produced by the `partitionListVector`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionListVector?: (ctx: PartitionListVectorContext) => void;
    /**
     * Enter a parse tree produced by the `partitionSimple`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    enterPartitionSimple?: (ctx: PartitionSimpleContext) => void;
    /**
     * Exit a parse tree produced by the `partitionSimple`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     */
    exitPartitionSimple?: (ctx: PartitionSimpleContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionDefinerAtom`.
     * @param ctx the parse tree
     */
    enterPartitionDefinerAtom?: (ctx: PartitionDefinerAtomContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionDefinerAtom`.
     * @param ctx the parse tree
     */
    exitPartitionDefinerAtom?: (ctx: PartitionDefinerAtomContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionDefinerVector`.
     * @param ctx the parse tree
     */
    enterPartitionDefinerVector?: (ctx: PartitionDefinerVectorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionDefinerVector`.
     * @param ctx the parse tree
     */
    exitPartitionDefinerVector?: (ctx: PartitionDefinerVectorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.subpartitionDefinition`.
     * @param ctx the parse tree
     */
    enterSubpartitionDefinition?: (ctx: SubpartitionDefinitionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.subpartitionDefinition`.
     * @param ctx the parse tree
     */
    exitSubpartitionDefinition?: (ctx: SubpartitionDefinitionContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionEngine`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionEngine?: (ctx: PartitionOptionEngineContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionEngine`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionEngine?: (ctx: PartitionOptionEngineContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionComment`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionComment?: (ctx: PartitionOptionCommentContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionComment`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionComment?: (ctx: PartitionOptionCommentContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionDataDirectory`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionDataDirectory?: (ctx: PartitionOptionDataDirectoryContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionDataDirectory`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionDataDirectory?: (ctx: PartitionOptionDataDirectoryContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionIndexDirectory`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionIndexDirectory?: (ctx: PartitionOptionIndexDirectoryContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionIndexDirectory`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionIndexDirectory?: (ctx: PartitionOptionIndexDirectoryContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionMaxRows`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionMaxRows?: (ctx: PartitionOptionMaxRowsContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionMaxRows`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionMaxRows?: (ctx: PartitionOptionMaxRowsContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionMinRows`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionMinRows?: (ctx: PartitionOptionMinRowsContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionMinRows`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionMinRows?: (ctx: PartitionOptionMinRowsContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionTablespace`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionTablespace?: (ctx: PartitionOptionTablespaceContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionTablespace`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionTablespace?: (ctx: PartitionOptionTablespaceContext) => void;
    /**
     * Enter a parse tree produced by the `partitionOptionNodeGroup`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    enterPartitionOptionNodeGroup?: (ctx: PartitionOptionNodeGroupContext) => void;
    /**
     * Exit a parse tree produced by the `partitionOptionNodeGroup`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     */
    exitPartitionOptionNodeGroup?: (ctx: PartitionOptionNodeGroupContext) => void;
    /**
     * Enter a parse tree produced by the `alterSimpleDatabase`
     * labeled alternative in `MySqlPredictParser.alterDatabase`.
     * @param ctx the parse tree
     */
    enterAlterSimpleDatabase?: (ctx: AlterSimpleDatabaseContext) => void;
    /**
     * Exit a parse tree produced by the `alterSimpleDatabase`
     * labeled alternative in `MySqlPredictParser.alterDatabase`.
     * @param ctx the parse tree
     */
    exitAlterSimpleDatabase?: (ctx: AlterSimpleDatabaseContext) => void;
    /**
     * Enter a parse tree produced by the `alterUpgradeName`
     * labeled alternative in `MySqlPredictParser.alterDatabase`.
     * @param ctx the parse tree
     */
    enterAlterUpgradeName?: (ctx: AlterUpgradeNameContext) => void;
    /**
     * Exit a parse tree produced by the `alterUpgradeName`
     * labeled alternative in `MySqlPredictParser.alterDatabase`.
     * @param ctx the parse tree
     */
    exitAlterUpgradeName?: (ctx: AlterUpgradeNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterEvent`.
     * @param ctx the parse tree
     */
    enterAlterEvent?: (ctx: AlterEventContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterEvent`.
     * @param ctx the parse tree
     */
    exitAlterEvent?: (ctx: AlterEventContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterFunction`.
     * @param ctx the parse tree
     */
    enterAlterFunction?: (ctx: AlterFunctionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterFunction`.
     * @param ctx the parse tree
     */
    exitAlterFunction?: (ctx: AlterFunctionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterInstance`.
     * @param ctx the parse tree
     */
    enterAlterInstance?: (ctx: AlterInstanceContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterInstance`.
     * @param ctx the parse tree
     */
    exitAlterInstance?: (ctx: AlterInstanceContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterLogfileGroup`.
     * @param ctx the parse tree
     */
    enterAlterLogfileGroup?: (ctx: AlterLogfileGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterLogfileGroup`.
     * @param ctx the parse tree
     */
    exitAlterLogfileGroup?: (ctx: AlterLogfileGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterProcedure`.
     * @param ctx the parse tree
     */
    enterAlterProcedure?: (ctx: AlterProcedureContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterProcedure`.
     * @param ctx the parse tree
     */
    exitAlterProcedure?: (ctx: AlterProcedureContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterServer`.
     * @param ctx the parse tree
     */
    enterAlterServer?: (ctx: AlterServerContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterServer`.
     * @param ctx the parse tree
     */
    exitAlterServer?: (ctx: AlterServerContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterTable`.
     * @param ctx the parse tree
     */
    enterAlterTable?: (ctx: AlterTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterTable`.
     * @param ctx the parse tree
     */
    exitAlterTable?: (ctx: AlterTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterTablespace`.
     * @param ctx the parse tree
     */
    enterAlterTablespace?: (ctx: AlterTablespaceContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterTablespace`.
     * @param ctx the parse tree
     */
    exitAlterTablespace?: (ctx: AlterTablespaceContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterView`.
     * @param ctx the parse tree
     */
    enterAlterView?: (ctx: AlterViewContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterView`.
     * @param ctx the parse tree
     */
    exitAlterView?: (ctx: AlterViewContext) => void;
    /**
     * Enter a parse tree produced by the `alterByTableOption`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByTableOption?: (ctx: AlterByTableOptionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByTableOption`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByTableOption?: (ctx: AlterByTableOptionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddColumn?: (ctx: AlterByAddColumnContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddColumn?: (ctx: AlterByAddColumnContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddColumns`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddColumns?: (ctx: AlterByAddColumnsContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddColumns`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddColumns?: (ctx: AlterByAddColumnsContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddIndex?: (ctx: AlterByAddIndexContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddIndex?: (ctx: AlterByAddIndexContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddSpecialIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddSpecialIndex?: (ctx: AlterByAddSpecialIndexContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddSpecialIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddSpecialIndex?: (ctx: AlterByAddSpecialIndexContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddPrimaryKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddPrimaryKey?: (ctx: AlterByAddPrimaryKeyContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddPrimaryKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddPrimaryKey?: (ctx: AlterByAddPrimaryKeyContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddUniqueKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddUniqueKey?: (ctx: AlterByAddUniqueKeyContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddUniqueKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddUniqueKey?: (ctx: AlterByAddUniqueKeyContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddForeignKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddForeignKey?: (ctx: AlterByAddForeignKeyContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddForeignKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddForeignKey?: (ctx: AlterByAddForeignKeyContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddCheckTableConstraint`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAddCheckTableConstraint?: (ctx: AlterByAddCheckTableConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddCheckTableConstraint`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAddCheckTableConstraint?: (ctx: AlterByAddCheckTableConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDropConstraintCheck`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByDropConstraintCheck?: (ctx: AlterByDropConstraintCheckContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDropConstraintCheck`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByDropConstraintCheck?: (ctx: AlterByDropConstraintCheckContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAlterCheckTableConstraint`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAlterCheckTableConstraint?: (ctx: AlterByAlterCheckTableConstraintContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAlterCheckTableConstraint`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAlterCheckTableConstraint?: (ctx: AlterByAlterCheckTableConstraintContext) => void;
    /**
     * Enter a parse tree produced by the `alterBySetAlgorithm`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterBySetAlgorithm?: (ctx: AlterBySetAlgorithmContext) => void;
    /**
     * Exit a parse tree produced by the `alterBySetAlgorithm`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterBySetAlgorithm?: (ctx: AlterBySetAlgorithmContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAlterColumnDefault`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAlterColumnDefault?: (ctx: AlterByAlterColumnDefaultContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAlterColumnDefault`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAlterColumnDefault?: (ctx: AlterByAlterColumnDefaultContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAlterIndexVisibility`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByAlterIndexVisibility?: (ctx: AlterByAlterIndexVisibilityContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAlterIndexVisibility`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByAlterIndexVisibility?: (ctx: AlterByAlterIndexVisibilityContext) => void;
    /**
     * Enter a parse tree produced by the `alterByChangeColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByChangeColumn?: (ctx: AlterByChangeColumnContext) => void;
    /**
     * Exit a parse tree produced by the `alterByChangeColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByChangeColumn?: (ctx: AlterByChangeColumnContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDefaultCharset`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByDefaultCharset?: (ctx: AlterByDefaultCharsetContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDefaultCharset`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByDefaultCharset?: (ctx: AlterByDefaultCharsetContext) => void;
    /**
     * Enter a parse tree produced by the `alterByConvertCharset`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByConvertCharset?: (ctx: AlterByConvertCharsetContext) => void;
    /**
     * Exit a parse tree produced by the `alterByConvertCharset`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByConvertCharset?: (ctx: AlterByConvertCharsetContext) => void;
    /**
     * Enter a parse tree produced by the `alterKeys`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterKeys?: (ctx: AlterKeysContext) => void;
    /**
     * Exit a parse tree produced by the `alterKeys`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterKeys?: (ctx: AlterKeysContext) => void;
    /**
     * Enter a parse tree produced by the `alterTablespaceOption`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterTablespaceOption?: (ctx: AlterTablespaceOptionContext) => void;
    /**
     * Exit a parse tree produced by the `alterTablespaceOption`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterTablespaceOption?: (ctx: AlterTablespaceOptionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDropColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByDropColumn?: (ctx: AlterByDropColumnContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDropColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByDropColumn?: (ctx: AlterByDropColumnContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDropIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByDropIndex?: (ctx: AlterByDropIndexContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDropIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByDropIndex?: (ctx: AlterByDropIndexContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDropPrimaryKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByDropPrimaryKey?: (ctx: AlterByDropPrimaryKeyContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDropPrimaryKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByDropPrimaryKey?: (ctx: AlterByDropPrimaryKeyContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDropForeignKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByDropForeignKey?: (ctx: AlterByDropForeignKeyContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDropForeignKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByDropForeignKey?: (ctx: AlterByDropForeignKeyContext) => void;
    /**
     * Enter a parse tree produced by the `alterByForce`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByForce?: (ctx: AlterByForceContext) => void;
    /**
     * Exit a parse tree produced by the `alterByForce`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByForce?: (ctx: AlterByForceContext) => void;
    /**
     * Enter a parse tree produced by the `alterByLock`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByLock?: (ctx: AlterByLockContext) => void;
    /**
     * Exit a parse tree produced by the `alterByLock`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByLock?: (ctx: AlterByLockContext) => void;
    /**
     * Enter a parse tree produced by the `alterByModifyColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByModifyColumn?: (ctx: AlterByModifyColumnContext) => void;
    /**
     * Exit a parse tree produced by the `alterByModifyColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByModifyColumn?: (ctx: AlterByModifyColumnContext) => void;
    /**
     * Enter a parse tree produced by the `alterByOrder`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByOrder?: (ctx: AlterByOrderContext) => void;
    /**
     * Exit a parse tree produced by the `alterByOrder`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByOrder?: (ctx: AlterByOrderContext) => void;
    /**
     * Enter a parse tree produced by the `alterByRenameColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByRenameColumn?: (ctx: AlterByRenameColumnContext) => void;
    /**
     * Exit a parse tree produced by the `alterByRenameColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByRenameColumn?: (ctx: AlterByRenameColumnContext) => void;
    /**
     * Enter a parse tree produced by the `alterByRenameIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByRenameIndex?: (ctx: AlterByRenameIndexContext) => void;
    /**
     * Exit a parse tree produced by the `alterByRenameIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByRenameIndex?: (ctx: AlterByRenameIndexContext) => void;
    /**
     * Enter a parse tree produced by the `alterByRename`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByRename?: (ctx: AlterByRenameContext) => void;
    /**
     * Exit a parse tree produced by the `alterByRename`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByRename?: (ctx: AlterByRenameContext) => void;
    /**
     * Enter a parse tree produced by the `alterByValidate`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterByValidate?: (ctx: AlterByValidateContext) => void;
    /**
     * Exit a parse tree produced by the `alterByValidate`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterByValidate?: (ctx: AlterByValidateContext) => void;
    /**
     * Enter a parse tree produced by the `alterPartition`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    enterAlterPartition?: (ctx: AlterPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterPartition`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     */
    exitAlterPartition?: (ctx: AlterPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAddPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByAddPartition?: (ctx: AlterByAddPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAddPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByAddPartition?: (ctx: AlterByAddPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDropPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByDropPartition?: (ctx: AlterByDropPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDropPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByDropPartition?: (ctx: AlterByDropPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByDiscardPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByDiscardPartition?: (ctx: AlterByDiscardPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByDiscardPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByDiscardPartition?: (ctx: AlterByDiscardPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByImportPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByImportPartition?: (ctx: AlterByImportPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByImportPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByImportPartition?: (ctx: AlterByImportPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByTruncatePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByTruncatePartition?: (ctx: AlterByTruncatePartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByTruncatePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByTruncatePartition?: (ctx: AlterByTruncatePartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByCoalescePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByCoalescePartition?: (ctx: AlterByCoalescePartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByCoalescePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByCoalescePartition?: (ctx: AlterByCoalescePartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByReorganizePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByReorganizePartition?: (ctx: AlterByReorganizePartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByReorganizePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByReorganizePartition?: (ctx: AlterByReorganizePartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByExchangePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByExchangePartition?: (ctx: AlterByExchangePartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByExchangePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByExchangePartition?: (ctx: AlterByExchangePartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByAnalyzePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByAnalyzePartition?: (ctx: AlterByAnalyzePartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByAnalyzePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByAnalyzePartition?: (ctx: AlterByAnalyzePartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByCheckPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByCheckPartition?: (ctx: AlterByCheckPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByCheckPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByCheckPartition?: (ctx: AlterByCheckPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByOptimizePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByOptimizePartition?: (ctx: AlterByOptimizePartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByOptimizePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByOptimizePartition?: (ctx: AlterByOptimizePartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByRebuildPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByRebuildPartition?: (ctx: AlterByRebuildPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByRebuildPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByRebuildPartition?: (ctx: AlterByRebuildPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByRepairPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByRepairPartition?: (ctx: AlterByRepairPartitionContext) => void;
    /**
     * Exit a parse tree produced by the `alterByRepairPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByRepairPartition?: (ctx: AlterByRepairPartitionContext) => void;
    /**
     * Enter a parse tree produced by the `alterByRemovePartitioning`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByRemovePartitioning?: (ctx: AlterByRemovePartitioningContext) => void;
    /**
     * Exit a parse tree produced by the `alterByRemovePartitioning`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByRemovePartitioning?: (ctx: AlterByRemovePartitioningContext) => void;
    /**
     * Enter a parse tree produced by the `alterByUpgradePartitioning`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    enterAlterByUpgradePartitioning?: (ctx: AlterByUpgradePartitioningContext) => void;
    /**
     * Exit a parse tree produced by the `alterByUpgradePartitioning`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     */
    exitAlterByUpgradePartitioning?: (ctx: AlterByUpgradePartitioningContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropDatabase`.
     * @param ctx the parse tree
     */
    enterDropDatabase?: (ctx: DropDatabaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropDatabase`.
     * @param ctx the parse tree
     */
    exitDropDatabase?: (ctx: DropDatabaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropEvent`.
     * @param ctx the parse tree
     */
    enterDropEvent?: (ctx: DropEventContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropEvent`.
     * @param ctx the parse tree
     */
    exitDropEvent?: (ctx: DropEventContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropIndex`.
     * @param ctx the parse tree
     */
    enterDropIndex?: (ctx: DropIndexContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropIndex`.
     * @param ctx the parse tree
     */
    exitDropIndex?: (ctx: DropIndexContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropLogfileGroup`.
     * @param ctx the parse tree
     */
    enterDropLogfileGroup?: (ctx: DropLogfileGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropLogfileGroup`.
     * @param ctx the parse tree
     */
    exitDropLogfileGroup?: (ctx: DropLogfileGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropProcedure`.
     * @param ctx the parse tree
     */
    enterDropProcedure?: (ctx: DropProcedureContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropProcedure`.
     * @param ctx the parse tree
     */
    exitDropProcedure?: (ctx: DropProcedureContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropFunction`.
     * @param ctx the parse tree
     */
    enterDropFunction?: (ctx: DropFunctionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropFunction`.
     * @param ctx the parse tree
     */
    exitDropFunction?: (ctx: DropFunctionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropServer`.
     * @param ctx the parse tree
     */
    enterDropServer?: (ctx: DropServerContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropServer`.
     * @param ctx the parse tree
     */
    exitDropServer?: (ctx: DropServerContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropSpatial`.
     * @param ctx the parse tree
     */
    enterDropSpatial?: (ctx: DropSpatialContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropSpatial`.
     * @param ctx the parse tree
     */
    exitDropSpatial?: (ctx: DropSpatialContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropTable`.
     * @param ctx the parse tree
     */
    enterDropTable?: (ctx: DropTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropTable`.
     * @param ctx the parse tree
     */
    exitDropTable?: (ctx: DropTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropTablespace`.
     * @param ctx the parse tree
     */
    enterDropTablespace?: (ctx: DropTablespaceContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropTablespace`.
     * @param ctx the parse tree
     */
    exitDropTablespace?: (ctx: DropTablespaceContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropTrigger`.
     * @param ctx the parse tree
     */
    enterDropTrigger?: (ctx: DropTriggerContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropTrigger`.
     * @param ctx the parse tree
     */
    exitDropTrigger?: (ctx: DropTriggerContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropView`.
     * @param ctx the parse tree
     */
    enterDropView?: (ctx: DropViewContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropView`.
     * @param ctx the parse tree
     */
    exitDropView?: (ctx: DropViewContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropRole`.
     * @param ctx the parse tree
     */
    enterDropRole?: (ctx: DropRoleContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropRole`.
     * @param ctx the parse tree
     */
    exitDropRole?: (ctx: DropRoleContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.setRole`.
     * @param ctx the parse tree
     */
    enterSetRole?: (ctx: SetRoleContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.setRole`.
     * @param ctx the parse tree
     */
    exitSetRole?: (ctx: SetRoleContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.renameTable`.
     * @param ctx the parse tree
     */
    enterRenameTable?: (ctx: RenameTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.renameTable`.
     * @param ctx the parse tree
     */
    exitRenameTable?: (ctx: RenameTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.renameTableClause`.
     * @param ctx the parse tree
     */
    enterRenameTableClause?: (ctx: RenameTableClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.renameTableClause`.
     * @param ctx the parse tree
     */
    exitRenameTableClause?: (ctx: RenameTableClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.truncateTable`.
     * @param ctx the parse tree
     */
    enterTruncateTable?: (ctx: TruncateTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.truncateTable`.
     * @param ctx the parse tree
     */
    exitTruncateTable?: (ctx: TruncateTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.callStatement`.
     * @param ctx the parse tree
     */
    enterCallStatement?: (ctx: CallStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.callStatement`.
     * @param ctx the parse tree
     */
    exitCallStatement?: (ctx: CallStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.deleteStatement`.
     * @param ctx the parse tree
     */
    enterDeleteStatement?: (ctx: DeleteStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.deleteStatement`.
     * @param ctx the parse tree
     */
    exitDeleteStatement?: (ctx: DeleteStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.doStatement`.
     * @param ctx the parse tree
     */
    enterDoStatement?: (ctx: DoStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.doStatement`.
     * @param ctx the parse tree
     */
    exitDoStatement?: (ctx: DoStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.handlerStatement`.
     * @param ctx the parse tree
     */
    enterHandlerStatement?: (ctx: HandlerStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.handlerStatement`.
     * @param ctx the parse tree
     */
    exitHandlerStatement?: (ctx: HandlerStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.insertStatement`.
     * @param ctx the parse tree
     */
    enterInsertStatement?: (ctx: InsertStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.insertStatement`.
     * @param ctx the parse tree
     */
    exitInsertStatement?: (ctx: InsertStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.asRowAlias`.
     * @param ctx the parse tree
     */
    enterAsRowAlias?: (ctx: AsRowAliasContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.asRowAlias`.
     * @param ctx the parse tree
     */
    exitAsRowAlias?: (ctx: AsRowAliasContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.selectOrTableOrValues`.
     * @param ctx the parse tree
     */
    enterSelectOrTableOrValues?: (ctx: SelectOrTableOrValuesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.selectOrTableOrValues`.
     * @param ctx the parse tree
     */
    exitSelectOrTableOrValues?: (ctx: SelectOrTableOrValuesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.interSectStatement`.
     * @param ctx the parse tree
     */
    enterInterSectStatement?: (ctx: InterSectStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.interSectStatement`.
     * @param ctx the parse tree
     */
    exitInterSectStatement?: (ctx: InterSectStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.interSectQuery`.
     * @param ctx the parse tree
     */
    enterInterSectQuery?: (ctx: InterSectQueryContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.interSectQuery`.
     * @param ctx the parse tree
     */
    exitInterSectQuery?: (ctx: InterSectQueryContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.loadDataStatement`.
     * @param ctx the parse tree
     */
    enterLoadDataStatement?: (ctx: LoadDataStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.loadDataStatement`.
     * @param ctx the parse tree
     */
    exitLoadDataStatement?: (ctx: LoadDataStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.loadXmlStatement`.
     * @param ctx the parse tree
     */
    enterLoadXmlStatement?: (ctx: LoadXmlStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.loadXmlStatement`.
     * @param ctx the parse tree
     */
    exitLoadXmlStatement?: (ctx: LoadXmlStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.parenthesizedQuery`.
     * @param ctx the parse tree
     */
    enterParenthesizedQuery?: (ctx: ParenthesizedQueryContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.parenthesizedQuery`.
     * @param ctx the parse tree
     */
    exitParenthesizedQuery?: (ctx: ParenthesizedQueryContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.replaceStatement`.
     * @param ctx the parse tree
     */
    enterReplaceStatement?: (ctx: ReplaceStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.replaceStatement`.
     * @param ctx the parse tree
     */
    exitReplaceStatement?: (ctx: ReplaceStatementContext) => void;
    /**
     * Enter a parse tree produced by the `unionAndLateralSelect`
     * labeled alternative in `MySqlPredictParser.selectStatement`.
     * @param ctx the parse tree
     */
    enterUnionAndLateralSelect?: (ctx: UnionAndLateralSelectContext) => void;
    /**
     * Exit a parse tree produced by the `unionAndLateralSelect`
     * labeled alternative in `MySqlPredictParser.selectStatement`.
     * @param ctx the parse tree
     */
    exitUnionAndLateralSelect?: (ctx: UnionAndLateralSelectContext) => void;
    /**
     * Enter a parse tree produced by the `selectExpression`
     * labeled alternative in `MySqlPredictParser.selectStatement`.
     * @param ctx the parse tree
     */
    enterSelectExpression?: (ctx: SelectExpressionContext) => void;
    /**
     * Exit a parse tree produced by the `selectExpression`
     * labeled alternative in `MySqlPredictParser.selectStatement`.
     * @param ctx the parse tree
     */
    exitSelectExpression?: (ctx: SelectExpressionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.setOperations`.
     * @param ctx the parse tree
     */
    enterSetOperations?: (ctx: SetOperationsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.setOperations`.
     * @param ctx the parse tree
     */
    exitSetOperations?: (ctx: SetOperationsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.queryExpressionBody`.
     * @param ctx the parse tree
     */
    enterQueryExpressionBody?: (ctx: QueryExpressionBodyContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.queryExpressionBody`.
     * @param ctx the parse tree
     */
    exitQueryExpressionBody?: (ctx: QueryExpressionBodyContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.queryItem`.
     * @param ctx the parse tree
     */
    enterQueryItem?: (ctx: QueryItemContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.queryItem`.
     * @param ctx the parse tree
     */
    exitQueryItem?: (ctx: QueryItemContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.queryPrimary`.
     * @param ctx the parse tree
     */
    enterQueryPrimary?: (ctx: QueryPrimaryContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.queryPrimary`.
     * @param ctx the parse tree
     */
    exitQueryPrimary?: (ctx: QueryPrimaryContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.updateStatement`.
     * @param ctx the parse tree
     */
    enterUpdateStatement?: (ctx: UpdateStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.updateStatement`.
     * @param ctx the parse tree
     */
    exitUpdateStatement?: (ctx: UpdateStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.valuesStatement`.
     * @param ctx the parse tree
     */
    enterValuesStatement?: (ctx: ValuesStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.valuesStatement`.
     * @param ctx the parse tree
     */
    exitValuesStatement?: (ctx: ValuesStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.parenthesizedQueryExpression`.
     * @param ctx the parse tree
     */
    enterParenthesizedQueryExpression?: (ctx: ParenthesizedQueryExpressionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.parenthesizedQueryExpression`.
     * @param ctx the parse tree
     */
    exitParenthesizedQueryExpression?: (ctx: ParenthesizedQueryExpressionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.queryBlock`.
     * @param ctx the parse tree
     */
    enterQueryBlock?: (ctx: QueryBlockContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.queryBlock`.
     * @param ctx the parse tree
     */
    exitQueryBlock?: (ctx: QueryBlockContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.replaceStatementValuesOrSelectOrTable`.
     * @param ctx the parse tree
     */
    enterReplaceStatementValuesOrSelectOrTable?: (ctx: ReplaceStatementValuesOrSelectOrTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.replaceStatementValuesOrSelectOrTable`.
     * @param ctx the parse tree
     */
    exitReplaceStatementValuesOrSelectOrTable?: (ctx: ReplaceStatementValuesOrSelectOrTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.rowValuesList`.
     * @param ctx the parse tree
     */
    enterRowValuesList?: (ctx: RowValuesListContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.rowValuesList`.
     * @param ctx the parse tree
     */
    exitRowValuesList?: (ctx: RowValuesListContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.setAssignmentList`.
     * @param ctx the parse tree
     */
    enterSetAssignmentList?: (ctx: SetAssignmentListContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.setAssignmentList`.
     * @param ctx the parse tree
     */
    exitSetAssignmentList?: (ctx: SetAssignmentListContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.updatedElement`.
     * @param ctx the parse tree
     */
    enterUpdatedElement?: (ctx: UpdatedElementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.updatedElement`.
     * @param ctx the parse tree
     */
    exitUpdatedElement?: (ctx: UpdatedElementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.assignmentField`.
     * @param ctx the parse tree
     */
    enterAssignmentField?: (ctx: AssignmentFieldContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.assignmentField`.
     * @param ctx the parse tree
     */
    exitAssignmentField?: (ctx: AssignmentFieldContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lockClause`.
     * @param ctx the parse tree
     */
    enterLockClause?: (ctx: LockClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lockClause`.
     * @param ctx the parse tree
     */
    exitLockClause?: (ctx: LockClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.singleDeleteStatement`.
     * @param ctx the parse tree
     */
    enterSingleDeleteStatement?: (ctx: SingleDeleteStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.singleDeleteStatement`.
     * @param ctx the parse tree
     */
    exitSingleDeleteStatement?: (ctx: SingleDeleteStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.multipleDeleteStatement`.
     * @param ctx the parse tree
     */
    enterMultipleDeleteStatement?: (ctx: MultipleDeleteStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.multipleDeleteStatement`.
     * @param ctx the parse tree
     */
    exitMultipleDeleteStatement?: (ctx: MultipleDeleteStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.handlerOpenStatement`.
     * @param ctx the parse tree
     */
    enterHandlerOpenStatement?: (ctx: HandlerOpenStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.handlerOpenStatement`.
     * @param ctx the parse tree
     */
    exitHandlerOpenStatement?: (ctx: HandlerOpenStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.handlerReadIndexStatement`.
     * @param ctx the parse tree
     */
    enterHandlerReadIndexStatement?: (ctx: HandlerReadIndexStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.handlerReadIndexStatement`.
     * @param ctx the parse tree
     */
    exitHandlerReadIndexStatement?: (ctx: HandlerReadIndexStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.handlerReadStatement`.
     * @param ctx the parse tree
     */
    enterHandlerReadStatement?: (ctx: HandlerReadStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.handlerReadStatement`.
     * @param ctx the parse tree
     */
    exitHandlerReadStatement?: (ctx: HandlerReadStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.handlerCloseStatement`.
     * @param ctx the parse tree
     */
    enterHandlerCloseStatement?: (ctx: HandlerCloseStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.handlerCloseStatement`.
     * @param ctx the parse tree
     */
    exitHandlerCloseStatement?: (ctx: HandlerCloseStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.importTableStatement`.
     * @param ctx the parse tree
     */
    enterImportTableStatement?: (ctx: ImportTableStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.importTableStatement`.
     * @param ctx the parse tree
     */
    exitImportTableStatement?: (ctx: ImportTableStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.singleUpdateStatement`.
     * @param ctx the parse tree
     */
    enterSingleUpdateStatement?: (ctx: SingleUpdateStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.singleUpdateStatement`.
     * @param ctx the parse tree
     */
    exitSingleUpdateStatement?: (ctx: SingleUpdateStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.multipleUpdateStatement`.
     * @param ctx the parse tree
     */
    enterMultipleUpdateStatement?: (ctx: MultipleUpdateStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.multipleUpdateStatement`.
     * @param ctx the parse tree
     */
    exitMultipleUpdateStatement?: (ctx: MultipleUpdateStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.orderByClause`.
     * @param ctx the parse tree
     */
    enterOrderByClause?: (ctx: OrderByClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.orderByClause`.
     * @param ctx the parse tree
     */
    exitOrderByClause?: (ctx: OrderByClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.orderByExpression`.
     * @param ctx the parse tree
     */
    enterOrderByExpression?: (ctx: OrderByExpressionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.orderByExpression`.
     * @param ctx the parse tree
     */
    exitOrderByExpression?: (ctx: OrderByExpressionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableSources`.
     * @param ctx the parse tree
     */
    enterTableSources?: (ctx: TableSourcesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableSources`.
     * @param ctx the parse tree
     */
    exitTableSources?: (ctx: TableSourcesContext) => void;
    /**
     * Enter a parse tree produced by the `tableSourceBase`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     */
    enterTableSourceBase?: (ctx: TableSourceBaseContext) => void;
    /**
     * Exit a parse tree produced by the `tableSourceBase`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     */
    exitTableSourceBase?: (ctx: TableSourceBaseContext) => void;
    /**
     * Enter a parse tree produced by the `tableSourceNested`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     */
    enterTableSourceNested?: (ctx: TableSourceNestedContext) => void;
    /**
     * Exit a parse tree produced by the `tableSourceNested`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     */
    exitTableSourceNested?: (ctx: TableSourceNestedContext) => void;
    /**
     * Enter a parse tree produced by the `tableJson`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     */
    enterTableJson?: (ctx: TableJsonContext) => void;
    /**
     * Exit a parse tree produced by the `tableJson`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     */
    exitTableJson?: (ctx: TableJsonContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableSubQueryTableSource`.
     * @param ctx the parse tree
     */
    enterTableSubQueryTableSource?: (ctx: TableSubQueryTableSourceContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableSubQueryTableSource`.
     * @param ctx the parse tree
     */
    exitTableSubQueryTableSource?: (ctx: TableSubQueryTableSourceContext) => void;
    /**
     * Enter a parse tree produced by the `atomTableItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     */
    enterAtomTableItem?: (ctx: AtomTableItemContext) => void;
    /**
     * Exit a parse tree produced by the `atomTableItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     */
    exitAtomTableItem?: (ctx: AtomTableItemContext) => void;
    /**
     * Enter a parse tree produced by the `subQueryTableItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     */
    enterSubQueryTableItem?: (ctx: SubQueryTableItemContext) => void;
    /**
     * Exit a parse tree produced by the `subQueryTableItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     */
    exitSubQueryTableItem?: (ctx: SubQueryTableItemContext) => void;
    /**
     * Enter a parse tree produced by the `tableSourcesItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     */
    enterTableSourcesItem?: (ctx: TableSourcesItemContext) => void;
    /**
     * Exit a parse tree produced by the `tableSourcesItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     */
    exitTableSourcesItem?: (ctx: TableSourcesItemContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.fullColumnNames`.
     * @param ctx the parse tree
     */
    enterFullColumnNames?: (ctx: FullColumnNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.fullColumnNames`.
     * @param ctx the parse tree
     */
    exitFullColumnNames?: (ctx: FullColumnNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexHint`.
     * @param ctx the parse tree
     */
    enterIndexHint?: (ctx: IndexHintContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexHint`.
     * @param ctx the parse tree
     */
    exitIndexHint?: (ctx: IndexHintContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexHintType`.
     * @param ctx the parse tree
     */
    enterIndexHintType?: (ctx: IndexHintTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexHintType`.
     * @param ctx the parse tree
     */
    exitIndexHintType?: (ctx: IndexHintTypeContext) => void;
    /**
     * Enter a parse tree produced by the `innerJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    enterInnerJoin?: (ctx: InnerJoinContext) => void;
    /**
     * Exit a parse tree produced by the `innerJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    exitInnerJoin?: (ctx: InnerJoinContext) => void;
    /**
     * Enter a parse tree produced by the `straightJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    enterStraightJoin?: (ctx: StraightJoinContext) => void;
    /**
     * Exit a parse tree produced by the `straightJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    exitStraightJoin?: (ctx: StraightJoinContext) => void;
    /**
     * Enter a parse tree produced by the `outerJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    enterOuterJoin?: (ctx: OuterJoinContext) => void;
    /**
     * Exit a parse tree produced by the `outerJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    exitOuterJoin?: (ctx: OuterJoinContext) => void;
    /**
     * Enter a parse tree produced by the `naturalJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    enterNaturalJoin?: (ctx: NaturalJoinContext) => void;
    /**
     * Exit a parse tree produced by the `naturalJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     */
    exitNaturalJoin?: (ctx: NaturalJoinContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.joinSpec`.
     * @param ctx the parse tree
     */
    enterJoinSpec?: (ctx: JoinSpecContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.joinSpec`.
     * @param ctx the parse tree
     */
    exitJoinSpec?: (ctx: JoinSpecContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.queryExpression`.
     * @param ctx the parse tree
     */
    enterQueryExpression?: (ctx: QueryExpressionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.queryExpression`.
     * @param ctx the parse tree
     */
    exitQueryExpression?: (ctx: QueryExpressionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.querySpecification`.
     * @param ctx the parse tree
     */
    enterQuerySpecification?: (ctx: QuerySpecificationContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.querySpecification`.
     * @param ctx the parse tree
     */
    exitQuerySpecification?: (ctx: QuerySpecificationContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.unionStatement`.
     * @param ctx the parse tree
     */
    enterUnionStatement?: (ctx: UnionStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.unionStatement`.
     * @param ctx the parse tree
     */
    exitUnionStatement?: (ctx: UnionStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lateralStatement`.
     * @param ctx the parse tree
     */
    enterLateralStatement?: (ctx: LateralStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lateralStatement`.
     * @param ctx the parse tree
     */
    exitLateralStatement?: (ctx: LateralStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.jsonTable`.
     * @param ctx the parse tree
     */
    enterJsonTable?: (ctx: JsonTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.jsonTable`.
     * @param ctx the parse tree
     */
    exitJsonTable?: (ctx: JsonTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.jsonColumnList`.
     * @param ctx the parse tree
     */
    enterJsonColumnList?: (ctx: JsonColumnListContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.jsonColumnList`.
     * @param ctx the parse tree
     */
    exitJsonColumnList?: (ctx: JsonColumnListContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.jsonColumn`.
     * @param ctx the parse tree
     */
    enterJsonColumn?: (ctx: JsonColumnContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.jsonColumn`.
     * @param ctx the parse tree
     */
    exitJsonColumn?: (ctx: JsonColumnContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.jsonOnEmpty`.
     * @param ctx the parse tree
     */
    enterJsonOnEmpty?: (ctx: JsonOnEmptyContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.jsonOnEmpty`.
     * @param ctx the parse tree
     */
    exitJsonOnEmpty?: (ctx: JsonOnEmptyContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.jsonOnError`.
     * @param ctx the parse tree
     */
    enterJsonOnError?: (ctx: JsonOnErrorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.jsonOnError`.
     * @param ctx the parse tree
     */
    exitJsonOnError?: (ctx: JsonOnErrorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.selectSpec`.
     * @param ctx the parse tree
     */
    enterSelectSpec?: (ctx: SelectSpecContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.selectSpec`.
     * @param ctx the parse tree
     */
    exitSelectSpec?: (ctx: SelectSpecContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.selectElements`.
     * @param ctx the parse tree
     */
    enterSelectElements?: (ctx: SelectElementsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.selectElements`.
     * @param ctx the parse tree
     */
    exitSelectElements?: (ctx: SelectElementsContext) => void;
    /**
     * Enter a parse tree produced by the `selectExpressionElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    enterSelectExpressionElement?: (ctx: SelectExpressionElementContext) => void;
    /**
     * Exit a parse tree produced by the `selectExpressionElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    exitSelectExpressionElement?: (ctx: SelectExpressionElementContext) => void;
    /**
     * Enter a parse tree produced by the `selectStarElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    enterSelectStarElement?: (ctx: SelectStarElementContext) => void;
    /**
     * Exit a parse tree produced by the `selectStarElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    exitSelectStarElement?: (ctx: SelectStarElementContext) => void;
    /**
     * Enter a parse tree produced by the `selectColumnElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    enterSelectColumnElement?: (ctx: SelectColumnElementContext) => void;
    /**
     * Exit a parse tree produced by the `selectColumnElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    exitSelectColumnElement?: (ctx: SelectColumnElementContext) => void;
    /**
     * Enter a parse tree produced by the `predictElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    enterPredictElement?: (ctx: PredictElementContext) => void;
    /**
     * Exit a parse tree produced by the `predictElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     */
    exitPredictElement?: (ctx: PredictElementContext) => void;
    /**
     * Enter a parse tree produced by the `selectIntoVariables`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     */
    enterSelectIntoVariables?: (ctx: SelectIntoVariablesContext) => void;
    /**
     * Exit a parse tree produced by the `selectIntoVariables`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     */
    exitSelectIntoVariables?: (ctx: SelectIntoVariablesContext) => void;
    /**
     * Enter a parse tree produced by the `selectIntoDumpFile`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     */
    enterSelectIntoDumpFile?: (ctx: SelectIntoDumpFileContext) => void;
    /**
     * Exit a parse tree produced by the `selectIntoDumpFile`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     */
    exitSelectIntoDumpFile?: (ctx: SelectIntoDumpFileContext) => void;
    /**
     * Enter a parse tree produced by the `selectIntoTextFile`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     */
    enterSelectIntoTextFile?: (ctx: SelectIntoTextFileContext) => void;
    /**
     * Exit a parse tree produced by the `selectIntoTextFile`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     */
    exitSelectIntoTextFile?: (ctx: SelectIntoTextFileContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.selectFieldsInto`.
     * @param ctx the parse tree
     */
    enterSelectFieldsInto?: (ctx: SelectFieldsIntoContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.selectFieldsInto`.
     * @param ctx the parse tree
     */
    exitSelectFieldsInto?: (ctx: SelectFieldsIntoContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.selectLinesInto`.
     * @param ctx the parse tree
     */
    enterSelectLinesInto?: (ctx: SelectLinesIntoContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.selectLinesInto`.
     * @param ctx the parse tree
     */
    exitSelectLinesInto?: (ctx: SelectLinesIntoContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.fromClause`.
     * @param ctx the parse tree
     */
    enterFromClause?: (ctx: FromClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.fromClause`.
     * @param ctx the parse tree
     */
    exitFromClause?: (ctx: FromClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.groupByClause`.
     * @param ctx the parse tree
     */
    enterGroupByClause?: (ctx: GroupByClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.groupByClause`.
     * @param ctx the parse tree
     */
    exitGroupByClause?: (ctx: GroupByClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.havingClause`.
     * @param ctx the parse tree
     */
    enterHavingClause?: (ctx: HavingClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.havingClause`.
     * @param ctx the parse tree
     */
    exitHavingClause?: (ctx: HavingClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.windowClause`.
     * @param ctx the parse tree
     */
    enterWindowClause?: (ctx: WindowClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.windowClause`.
     * @param ctx the parse tree
     */
    exitWindowClause?: (ctx: WindowClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.groupByItem`.
     * @param ctx the parse tree
     */
    enterGroupByItem?: (ctx: GroupByItemContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.groupByItem`.
     * @param ctx the parse tree
     */
    exitGroupByItem?: (ctx: GroupByItemContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.limitClause`.
     * @param ctx the parse tree
     */
    enterLimitClause?: (ctx: LimitClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.limitClause`.
     * @param ctx the parse tree
     */
    exitLimitClause?: (ctx: LimitClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.limitClauseAtom`.
     * @param ctx the parse tree
     */
    enterLimitClauseAtom?: (ctx: LimitClauseAtomContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.limitClauseAtom`.
     * @param ctx the parse tree
     */
    exitLimitClauseAtom?: (ctx: LimitClauseAtomContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.startTransaction`.
     * @param ctx the parse tree
     */
    enterStartTransaction?: (ctx: StartTransactionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.startTransaction`.
     * @param ctx the parse tree
     */
    exitStartTransaction?: (ctx: StartTransactionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.beginWork`.
     * @param ctx the parse tree
     */
    enterBeginWork?: (ctx: BeginWorkContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.beginWork`.
     * @param ctx the parse tree
     */
    exitBeginWork?: (ctx: BeginWorkContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.commitWork`.
     * @param ctx the parse tree
     */
    enterCommitWork?: (ctx: CommitWorkContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.commitWork`.
     * @param ctx the parse tree
     */
    exitCommitWork?: (ctx: CommitWorkContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.rollbackWork`.
     * @param ctx the parse tree
     */
    enterRollbackWork?: (ctx: RollbackWorkContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.rollbackWork`.
     * @param ctx the parse tree
     */
    exitRollbackWork?: (ctx: RollbackWorkContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.savepointStatement`.
     * @param ctx the parse tree
     */
    enterSavepointStatement?: (ctx: SavepointStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.savepointStatement`.
     * @param ctx the parse tree
     */
    exitSavepointStatement?: (ctx: SavepointStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.rollbackStatement`.
     * @param ctx the parse tree
     */
    enterRollbackStatement?: (ctx: RollbackStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.rollbackStatement`.
     * @param ctx the parse tree
     */
    exitRollbackStatement?: (ctx: RollbackStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.releaseStatement`.
     * @param ctx the parse tree
     */
    enterReleaseStatement?: (ctx: ReleaseStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.releaseStatement`.
     * @param ctx the parse tree
     */
    exitReleaseStatement?: (ctx: ReleaseStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lockTables`.
     * @param ctx the parse tree
     */
    enterLockTables?: (ctx: LockTablesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lockTables`.
     * @param ctx the parse tree
     */
    exitLockTables?: (ctx: LockTablesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.unlockTables`.
     * @param ctx the parse tree
     */
    enterUnlockTables?: (ctx: UnlockTablesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.unlockTables`.
     * @param ctx the parse tree
     */
    exitUnlockTables?: (ctx: UnlockTablesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.setAutocommitStatement`.
     * @param ctx the parse tree
     */
    enterSetAutocommitStatement?: (ctx: SetAutocommitStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.setAutocommitStatement`.
     * @param ctx the parse tree
     */
    exitSetAutocommitStatement?: (ctx: SetAutocommitStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.setTransactionStatement`.
     * @param ctx the parse tree
     */
    enterSetTransactionStatement?: (ctx: SetTransactionStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.setTransactionStatement`.
     * @param ctx the parse tree
     */
    exitSetTransactionStatement?: (ctx: SetTransactionStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.transactionMode`.
     * @param ctx the parse tree
     */
    enterTransactionMode?: (ctx: TransactionModeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.transactionMode`.
     * @param ctx the parse tree
     */
    exitTransactionMode?: (ctx: TransactionModeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lockTableElement`.
     * @param ctx the parse tree
     */
    enterLockTableElement?: (ctx: LockTableElementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lockTableElement`.
     * @param ctx the parse tree
     */
    exitLockTableElement?: (ctx: LockTableElementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lockAction`.
     * @param ctx the parse tree
     */
    enterLockAction?: (ctx: LockActionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lockAction`.
     * @param ctx the parse tree
     */
    exitLockAction?: (ctx: LockActionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.transactionOption`.
     * @param ctx the parse tree
     */
    enterTransactionOption?: (ctx: TransactionOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.transactionOption`.
     * @param ctx the parse tree
     */
    exitTransactionOption?: (ctx: TransactionOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.transactionLevel`.
     * @param ctx the parse tree
     */
    enterTransactionLevel?: (ctx: TransactionLevelContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.transactionLevel`.
     * @param ctx the parse tree
     */
    exitTransactionLevel?: (ctx: TransactionLevelContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.changeMaster`.
     * @param ctx the parse tree
     */
    enterChangeMaster?: (ctx: ChangeMasterContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.changeMaster`.
     * @param ctx the parse tree
     */
    exitChangeMaster?: (ctx: ChangeMasterContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.changeReplicationFilter`.
     * @param ctx the parse tree
     */
    enterChangeReplicationFilter?: (ctx: ChangeReplicationFilterContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.changeReplicationFilter`.
     * @param ctx the parse tree
     */
    exitChangeReplicationFilter?: (ctx: ChangeReplicationFilterContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.changeReplicationSource`.
     * @param ctx the parse tree
     */
    enterChangeReplicationSource?: (ctx: ChangeReplicationSourceContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.changeReplicationSource`.
     * @param ctx the parse tree
     */
    exitChangeReplicationSource?: (ctx: ChangeReplicationSourceContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.purgeBinaryLogs`.
     * @param ctx the parse tree
     */
    enterPurgeBinaryLogs?: (ctx: PurgeBinaryLogsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.purgeBinaryLogs`.
     * @param ctx the parse tree
     */
    exitPurgeBinaryLogs?: (ctx: PurgeBinaryLogsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.startSlaveOrReplica`.
     * @param ctx the parse tree
     */
    enterStartSlaveOrReplica?: (ctx: StartSlaveOrReplicaContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.startSlaveOrReplica`.
     * @param ctx the parse tree
     */
    exitStartSlaveOrReplica?: (ctx: StartSlaveOrReplicaContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.stopSlaveOrReplica`.
     * @param ctx the parse tree
     */
    enterStopSlaveOrReplica?: (ctx: StopSlaveOrReplicaContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.stopSlaveOrReplica`.
     * @param ctx the parse tree
     */
    exitStopSlaveOrReplica?: (ctx: StopSlaveOrReplicaContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.startGroupReplication`.
     * @param ctx the parse tree
     */
    enterStartGroupReplication?: (ctx: StartGroupReplicationContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.startGroupReplication`.
     * @param ctx the parse tree
     */
    exitStartGroupReplication?: (ctx: StartGroupReplicationContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.stopGroupReplication`.
     * @param ctx the parse tree
     */
    enterStopGroupReplication?: (ctx: StopGroupReplicationContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.stopGroupReplication`.
     * @param ctx the parse tree
     */
    exitStopGroupReplication?: (ctx: StopGroupReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `masterStringOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    enterMasterStringOption?: (ctx: MasterStringOptionContext) => void;
    /**
     * Exit a parse tree produced by the `masterStringOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    exitMasterStringOption?: (ctx: MasterStringOptionContext) => void;
    /**
     * Enter a parse tree produced by the `masterDecimalOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    enterMasterDecimalOption?: (ctx: MasterDecimalOptionContext) => void;
    /**
     * Exit a parse tree produced by the `masterDecimalOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    exitMasterDecimalOption?: (ctx: MasterDecimalOptionContext) => void;
    /**
     * Enter a parse tree produced by the `masterBoolOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    enterMasterBoolOption?: (ctx: MasterBoolOptionContext) => void;
    /**
     * Exit a parse tree produced by the `masterBoolOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    exitMasterBoolOption?: (ctx: MasterBoolOptionContext) => void;
    /**
     * Enter a parse tree produced by the `v8AddMasterOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    enterV8AddMasterOption?: (ctx: V8AddMasterOptionContext) => void;
    /**
     * Exit a parse tree produced by the `v8AddMasterOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    exitV8AddMasterOption?: (ctx: V8AddMasterOptionContext) => void;
    /**
     * Enter a parse tree produced by the `masterUidListOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    enterMasterUidListOption?: (ctx: MasterUidListOptionContext) => void;
    /**
     * Exit a parse tree produced by the `masterUidListOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     */
    exitMasterUidListOption?: (ctx: MasterUidListOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.stringMasterOption`.
     * @param ctx the parse tree
     */
    enterStringMasterOption?: (ctx: StringMasterOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.stringMasterOption`.
     * @param ctx the parse tree
     */
    exitStringMasterOption?: (ctx: StringMasterOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.decimalMasterOption`.
     * @param ctx the parse tree
     */
    enterDecimalMasterOption?: (ctx: DecimalMasterOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.decimalMasterOption`.
     * @param ctx the parse tree
     */
    exitDecimalMasterOption?: (ctx: DecimalMasterOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.boolMasterOption`.
     * @param ctx the parse tree
     */
    enterBoolMasterOption?: (ctx: BoolMasterOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.boolMasterOption`.
     * @param ctx the parse tree
     */
    exitBoolMasterOption?: (ctx: BoolMasterOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.v8NewMasterOption`.
     * @param ctx the parse tree
     */
    enterV8NewMasterOption?: (ctx: V8NewMasterOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.v8NewMasterOption`.
     * @param ctx the parse tree
     */
    exitV8NewMasterOption?: (ctx: V8NewMasterOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sourceStringOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    enterSourceStringOption?: (ctx: SourceStringOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sourceStringOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    exitSourceStringOption?: (ctx: SourceStringOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sourceDecimalOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    enterSourceDecimalOption?: (ctx: SourceDecimalOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sourceDecimalOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    exitSourceDecimalOption?: (ctx: SourceDecimalOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sourceBoolOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    enterSourceBoolOption?: (ctx: SourceBoolOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sourceBoolOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    exitSourceBoolOption?: (ctx: SourceBoolOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sourceOtherOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    enterSourceOtherOption?: (ctx: SourceOtherOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sourceOtherOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    exitSourceOtherOption?: (ctx: SourceOtherOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sourceUidListOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    enterSourceUidListOption?: (ctx: SourceUidListOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sourceUidListOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     */
    exitSourceUidListOption?: (ctx: SourceUidListOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.stringSourceOption`.
     * @param ctx the parse tree
     */
    enterStringSourceOption?: (ctx: StringSourceOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.stringSourceOption`.
     * @param ctx the parse tree
     */
    exitStringSourceOption?: (ctx: StringSourceOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.decimalSourceOption`.
     * @param ctx the parse tree
     */
    enterDecimalSourceOption?: (ctx: DecimalSourceOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.decimalSourceOption`.
     * @param ctx the parse tree
     */
    exitDecimalSourceOption?: (ctx: DecimalSourceOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.boolSourceOption`.
     * @param ctx the parse tree
     */
    enterBoolSourceOption?: (ctx: BoolSourceOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.boolSourceOption`.
     * @param ctx the parse tree
     */
    exitBoolSourceOption?: (ctx: BoolSourceOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.otherSourceOption`.
     * @param ctx the parse tree
     */
    enterOtherSourceOption?: (ctx: OtherSourceOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.otherSourceOption`.
     * @param ctx the parse tree
     */
    exitOtherSourceOption?: (ctx: OtherSourceOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.channelOption`.
     * @param ctx the parse tree
     */
    enterChannelOption?: (ctx: ChannelOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.channelOption`.
     * @param ctx the parse tree
     */
    exitChannelOption?: (ctx: ChannelOptionContext) => void;
    /**
     * Enter a parse tree produced by the `doDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterDoDbReplication?: (ctx: DoDbReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `doDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitDoDbReplication?: (ctx: DoDbReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `ignoreDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterIgnoreDbReplication?: (ctx: IgnoreDbReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `ignoreDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitIgnoreDbReplication?: (ctx: IgnoreDbReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `doTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterDoTableReplication?: (ctx: DoTableReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `doTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitDoTableReplication?: (ctx: DoTableReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `ignoreTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterIgnoreTableReplication?: (ctx: IgnoreTableReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `ignoreTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitIgnoreTableReplication?: (ctx: IgnoreTableReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `wildDoTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterWildDoTableReplication?: (ctx: WildDoTableReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `wildDoTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitWildDoTableReplication?: (ctx: WildDoTableReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `wildIgnoreTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterWildIgnoreTableReplication?: (ctx: WildIgnoreTableReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `wildIgnoreTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitWildIgnoreTableReplication?: (ctx: WildIgnoreTableReplicationContext) => void;
    /**
     * Enter a parse tree produced by the `rewriteDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    enterRewriteDbReplication?: (ctx: RewriteDbReplicationContext) => void;
    /**
     * Exit a parse tree produced by the `rewriteDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     */
    exitRewriteDbReplication?: (ctx: RewriteDbReplicationContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tablePair`.
     * @param ctx the parse tree
     */
    enterTablePair?: (ctx: TablePairContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tablePair`.
     * @param ctx the parse tree
     */
    exitTablePair?: (ctx: TablePairContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.threadType`.
     * @param ctx the parse tree
     */
    enterThreadType?: (ctx: ThreadTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.threadType`.
     * @param ctx the parse tree
     */
    exitThreadType?: (ctx: ThreadTypeContext) => void;
    /**
     * Enter a parse tree produced by the `gtidsUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    enterGtidsUntilOption?: (ctx: GtidsUntilOptionContext) => void;
    /**
     * Exit a parse tree produced by the `gtidsUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    exitGtidsUntilOption?: (ctx: GtidsUntilOptionContext) => void;
    /**
     * Enter a parse tree produced by the `masterLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    enterMasterLogUntilOption?: (ctx: MasterLogUntilOptionContext) => void;
    /**
     * Exit a parse tree produced by the `masterLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    exitMasterLogUntilOption?: (ctx: MasterLogUntilOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sourceLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    enterSourceLogUntilOption?: (ctx: SourceLogUntilOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sourceLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    exitSourceLogUntilOption?: (ctx: SourceLogUntilOptionContext) => void;
    /**
     * Enter a parse tree produced by the `relayLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    enterRelayLogUntilOption?: (ctx: RelayLogUntilOptionContext) => void;
    /**
     * Exit a parse tree produced by the `relayLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    exitRelayLogUntilOption?: (ctx: RelayLogUntilOptionContext) => void;
    /**
     * Enter a parse tree produced by the `sqlGapsUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    enterSqlGapsUntilOption?: (ctx: SqlGapsUntilOptionContext) => void;
    /**
     * Exit a parse tree produced by the `sqlGapsUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     */
    exitSqlGapsUntilOption?: (ctx: SqlGapsUntilOptionContext) => void;
    /**
     * Enter a parse tree produced by the `userConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    enterUserConnectionOption?: (ctx: UserConnectionOptionContext) => void;
    /**
     * Exit a parse tree produced by the `userConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    exitUserConnectionOption?: (ctx: UserConnectionOptionContext) => void;
    /**
     * Enter a parse tree produced by the `passwordConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    enterPasswordConnectionOption?: (ctx: PasswordConnectionOptionContext) => void;
    /**
     * Exit a parse tree produced by the `passwordConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    exitPasswordConnectionOption?: (ctx: PasswordConnectionOptionContext) => void;
    /**
     * Enter a parse tree produced by the `defaultAuthConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    enterDefaultAuthConnectionOption?: (ctx: DefaultAuthConnectionOptionContext) => void;
    /**
     * Exit a parse tree produced by the `defaultAuthConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    exitDefaultAuthConnectionOption?: (ctx: DefaultAuthConnectionOptionContext) => void;
    /**
     * Enter a parse tree produced by the `pluginDirConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    enterPluginDirConnectionOption?: (ctx: PluginDirConnectionOptionContext) => void;
    /**
     * Exit a parse tree produced by the `pluginDirConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     */
    exitPluginDirConnectionOption?: (ctx: PluginDirConnectionOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.gtuidSet`.
     * @param ctx the parse tree
     */
    enterGtuidSet?: (ctx: GtuidSetContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.gtuidSet`.
     * @param ctx the parse tree
     */
    exitGtuidSet?: (ctx: GtuidSetContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xaStartTransaction`.
     * @param ctx the parse tree
     */
    enterXaStartTransaction?: (ctx: XaStartTransactionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xaStartTransaction`.
     * @param ctx the parse tree
     */
    exitXaStartTransaction?: (ctx: XaStartTransactionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xaEndTransaction`.
     * @param ctx the parse tree
     */
    enterXaEndTransaction?: (ctx: XaEndTransactionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xaEndTransaction`.
     * @param ctx the parse tree
     */
    exitXaEndTransaction?: (ctx: XaEndTransactionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xaPrepareStatement`.
     * @param ctx the parse tree
     */
    enterXaPrepareStatement?: (ctx: XaPrepareStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xaPrepareStatement`.
     * @param ctx the parse tree
     */
    exitXaPrepareStatement?: (ctx: XaPrepareStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xaCommitWork`.
     * @param ctx the parse tree
     */
    enterXaCommitWork?: (ctx: XaCommitWorkContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xaCommitWork`.
     * @param ctx the parse tree
     */
    exitXaCommitWork?: (ctx: XaCommitWorkContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xaRollbackWork`.
     * @param ctx the parse tree
     */
    enterXaRollbackWork?: (ctx: XaRollbackWorkContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xaRollbackWork`.
     * @param ctx the parse tree
     */
    exitXaRollbackWork?: (ctx: XaRollbackWorkContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xaRecoverWork`.
     * @param ctx the parse tree
     */
    enterXaRecoverWork?: (ctx: XaRecoverWorkContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xaRecoverWork`.
     * @param ctx the parse tree
     */
    exitXaRecoverWork?: (ctx: XaRecoverWorkContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.prepareStatement`.
     * @param ctx the parse tree
     */
    enterPrepareStatement?: (ctx: PrepareStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.prepareStatement`.
     * @param ctx the parse tree
     */
    exitPrepareStatement?: (ctx: PrepareStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.executeStatement`.
     * @param ctx the parse tree
     */
    enterExecuteStatement?: (ctx: ExecuteStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.executeStatement`.
     * @param ctx the parse tree
     */
    exitExecuteStatement?: (ctx: ExecuteStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.deallocatePrepare`.
     * @param ctx the parse tree
     */
    enterDeallocatePrepare?: (ctx: DeallocatePrepareContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.deallocatePrepare`.
     * @param ctx the parse tree
     */
    exitDeallocatePrepare?: (ctx: DeallocatePrepareContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.routineBody`.
     * @param ctx the parse tree
     */
    enterRoutineBody?: (ctx: RoutineBodyContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.routineBody`.
     * @param ctx the parse tree
     */
    exitRoutineBody?: (ctx: RoutineBodyContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.blockStatement`.
     * @param ctx the parse tree
     */
    enterBlockStatement?: (ctx: BlockStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.blockStatement`.
     * @param ctx the parse tree
     */
    exitBlockStatement?: (ctx: BlockStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.caseStatement`.
     * @param ctx the parse tree
     */
    enterCaseStatement?: (ctx: CaseStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.caseStatement`.
     * @param ctx the parse tree
     */
    exitCaseStatement?: (ctx: CaseStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.ifStatement`.
     * @param ctx the parse tree
     */
    enterIfStatement?: (ctx: IfStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.ifStatement`.
     * @param ctx the parse tree
     */
    exitIfStatement?: (ctx: IfStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.iterateStatement`.
     * @param ctx the parse tree
     */
    enterIterateStatement?: (ctx: IterateStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.iterateStatement`.
     * @param ctx the parse tree
     */
    exitIterateStatement?: (ctx: IterateStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.leaveStatement`.
     * @param ctx the parse tree
     */
    enterLeaveStatement?: (ctx: LeaveStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.leaveStatement`.
     * @param ctx the parse tree
     */
    exitLeaveStatement?: (ctx: LeaveStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.loopStatement`.
     * @param ctx the parse tree
     */
    enterLoopStatement?: (ctx: LoopStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.loopStatement`.
     * @param ctx the parse tree
     */
    exitLoopStatement?: (ctx: LoopStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.repeatStatement`.
     * @param ctx the parse tree
     */
    enterRepeatStatement?: (ctx: RepeatStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.repeatStatement`.
     * @param ctx the parse tree
     */
    exitRepeatStatement?: (ctx: RepeatStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.returnStatement`.
     * @param ctx the parse tree
     */
    enterReturnStatement?: (ctx: ReturnStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.returnStatement`.
     * @param ctx the parse tree
     */
    exitReturnStatement?: (ctx: ReturnStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.whileStatement`.
     * @param ctx the parse tree
     */
    enterWhileStatement?: (ctx: WhileStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.whileStatement`.
     * @param ctx the parse tree
     */
    exitWhileStatement?: (ctx: WhileStatementContext) => void;
    /**
     * Enter a parse tree produced by the `CloseCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     */
    enterCloseCursor?: (ctx: CloseCursorContext) => void;
    /**
     * Exit a parse tree produced by the `CloseCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     */
    exitCloseCursor?: (ctx: CloseCursorContext) => void;
    /**
     * Enter a parse tree produced by the `FetchCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     */
    enterFetchCursor?: (ctx: FetchCursorContext) => void;
    /**
     * Exit a parse tree produced by the `FetchCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     */
    exitFetchCursor?: (ctx: FetchCursorContext) => void;
    /**
     * Enter a parse tree produced by the `OpenCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     */
    enterOpenCursor?: (ctx: OpenCursorContext) => void;
    /**
     * Exit a parse tree produced by the `OpenCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     */
    exitOpenCursor?: (ctx: OpenCursorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.declareVariable`.
     * @param ctx the parse tree
     */
    enterDeclareVariable?: (ctx: DeclareVariableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.declareVariable`.
     * @param ctx the parse tree
     */
    exitDeclareVariable?: (ctx: DeclareVariableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.declareCondition`.
     * @param ctx the parse tree
     */
    enterDeclareCondition?: (ctx: DeclareConditionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.declareCondition`.
     * @param ctx the parse tree
     */
    exitDeclareCondition?: (ctx: DeclareConditionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.declareCursor`.
     * @param ctx the parse tree
     */
    enterDeclareCursor?: (ctx: DeclareCursorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.declareCursor`.
     * @param ctx the parse tree
     */
    exitDeclareCursor?: (ctx: DeclareCursorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.declareHandler`.
     * @param ctx the parse tree
     */
    enterDeclareHandler?: (ctx: DeclareHandlerContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.declareHandler`.
     * @param ctx the parse tree
     */
    exitDeclareHandler?: (ctx: DeclareHandlerContext) => void;
    /**
     * Enter a parse tree produced by the `handlerConditionCode`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    enterHandlerConditionCode?: (ctx: HandlerConditionCodeContext) => void;
    /**
     * Exit a parse tree produced by the `handlerConditionCode`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    exitHandlerConditionCode?: (ctx: HandlerConditionCodeContext) => void;
    /**
     * Enter a parse tree produced by the `handlerConditionState`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    enterHandlerConditionState?: (ctx: HandlerConditionStateContext) => void;
    /**
     * Exit a parse tree produced by the `handlerConditionState`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    exitHandlerConditionState?: (ctx: HandlerConditionStateContext) => void;
    /**
     * Enter a parse tree produced by the `handlerConditionName`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    enterHandlerConditionName?: (ctx: HandlerConditionNameContext) => void;
    /**
     * Exit a parse tree produced by the `handlerConditionName`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    exitHandlerConditionName?: (ctx: HandlerConditionNameContext) => void;
    /**
     * Enter a parse tree produced by the `handlerConditionWarning`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    enterHandlerConditionWarning?: (ctx: HandlerConditionWarningContext) => void;
    /**
     * Exit a parse tree produced by the `handlerConditionWarning`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    exitHandlerConditionWarning?: (ctx: HandlerConditionWarningContext) => void;
    /**
     * Enter a parse tree produced by the `handlerConditionNotfound`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    enterHandlerConditionNotfound?: (ctx: HandlerConditionNotfoundContext) => void;
    /**
     * Exit a parse tree produced by the `handlerConditionNotfound`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    exitHandlerConditionNotfound?: (ctx: HandlerConditionNotfoundContext) => void;
    /**
     * Enter a parse tree produced by the `handlerConditionException`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    enterHandlerConditionException?: (ctx: HandlerConditionExceptionContext) => void;
    /**
     * Exit a parse tree produced by the `handlerConditionException`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     */
    exitHandlerConditionException?: (ctx: HandlerConditionExceptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.procedureSqlStatement`.
     * @param ctx the parse tree
     */
    enterProcedureSqlStatement?: (ctx: ProcedureSqlStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.procedureSqlStatement`.
     * @param ctx the parse tree
     */
    exitProcedureSqlStatement?: (ctx: ProcedureSqlStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.caseAlternative`.
     * @param ctx the parse tree
     */
    enterCaseAlternative?: (ctx: CaseAlternativeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.caseAlternative`.
     * @param ctx the parse tree
     */
    exitCaseAlternative?: (ctx: CaseAlternativeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.elifAlternative`.
     * @param ctx the parse tree
     */
    enterElifAlternative?: (ctx: ElifAlternativeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.elifAlternative`.
     * @param ctx the parse tree
     */
    exitElifAlternative?: (ctx: ElifAlternativeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterUser`.
     * @param ctx the parse tree
     */
    enterAlterUser?: (ctx: AlterUserContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterUser`.
     * @param ctx the parse tree
     */
    exitAlterUser?: (ctx: AlterUserContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createUser`.
     * @param ctx the parse tree
     */
    enterCreateUser?: (ctx: CreateUserContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createUser`.
     * @param ctx the parse tree
     */
    exitCreateUser?: (ctx: CreateUserContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropUser`.
     * @param ctx the parse tree
     */
    enterDropUser?: (ctx: DropUserContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropUser`.
     * @param ctx the parse tree
     */
    exitDropUser?: (ctx: DropUserContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.grantStatement`.
     * @param ctx the parse tree
     */
    enterGrantStatement?: (ctx: GrantStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.grantStatement`.
     * @param ctx the parse tree
     */
    exitGrantStatement?: (ctx: GrantStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.roleOption`.
     * @param ctx the parse tree
     */
    enterRoleOption?: (ctx: RoleOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.roleOption`.
     * @param ctx the parse tree
     */
    exitRoleOption?: (ctx: RoleOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.grantProxy`.
     * @param ctx the parse tree
     */
    enterGrantProxy?: (ctx: GrantProxyContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.grantProxy`.
     * @param ctx the parse tree
     */
    exitGrantProxy?: (ctx: GrantProxyContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterResourceGroup`.
     * @param ctx the parse tree
     */
    enterAlterResourceGroup?: (ctx: AlterResourceGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterResourceGroup`.
     * @param ctx the parse tree
     */
    exitAlterResourceGroup?: (ctx: AlterResourceGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createResourceGroup`.
     * @param ctx the parse tree
     */
    enterCreateResourceGroup?: (ctx: CreateResourceGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createResourceGroup`.
     * @param ctx the parse tree
     */
    exitCreateResourceGroup?: (ctx: CreateResourceGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dropResourceGroup`.
     * @param ctx the parse tree
     */
    enterDropResourceGroup?: (ctx: DropResourceGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dropResourceGroup`.
     * @param ctx the parse tree
     */
    exitDropResourceGroup?: (ctx: DropResourceGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.setResourceGroup`.
     * @param ctx the parse tree
     */
    enterSetResourceGroup?: (ctx: SetResourceGroupContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.setResourceGroup`.
     * @param ctx the parse tree
     */
    exitSetResourceGroup?: (ctx: SetResourceGroupContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.resourceGroupVcpuSpec`.
     * @param ctx the parse tree
     */
    enterResourceGroupVcpuSpec?: (ctx: ResourceGroupVcpuSpecContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.resourceGroupVcpuSpec`.
     * @param ctx the parse tree
     */
    exitResourceGroupVcpuSpec?: (ctx: ResourceGroupVcpuSpecContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.renameUser`.
     * @param ctx the parse tree
     */
    enterRenameUser?: (ctx: RenameUserContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.renameUser`.
     * @param ctx the parse tree
     */
    exitRenameUser?: (ctx: RenameUserContext) => void;
    /**
     * Enter a parse tree produced by the `detailRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     */
    enterDetailRevoke?: (ctx: DetailRevokeContext) => void;
    /**
     * Exit a parse tree produced by the `detailRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     */
    exitDetailRevoke?: (ctx: DetailRevokeContext) => void;
    /**
     * Enter a parse tree produced by the `shortRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     */
    enterShortRevoke?: (ctx: ShortRevokeContext) => void;
    /**
     * Exit a parse tree produced by the `shortRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     */
    exitShortRevoke?: (ctx: ShortRevokeContext) => void;
    /**
     * Enter a parse tree produced by the `proxyAndRoleRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     */
    enterProxyAndRoleRevoke?: (ctx: ProxyAndRoleRevokeContext) => void;
    /**
     * Exit a parse tree produced by the `proxyAndRoleRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     */
    exitProxyAndRoleRevoke?: (ctx: ProxyAndRoleRevokeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.ignoreUnknownUser`.
     * @param ctx the parse tree
     */
    enterIgnoreUnknownUser?: (ctx: IgnoreUnknownUserContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.ignoreUnknownUser`.
     * @param ctx the parse tree
     */
    exitIgnoreUnknownUser?: (ctx: IgnoreUnknownUserContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.privilegeObjectType`.
     * @param ctx the parse tree
     */
    enterPrivilegeObjectType?: (ctx: PrivilegeObjectTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.privilegeObjectType`.
     * @param ctx the parse tree
     */
    exitPrivilegeObjectType?: (ctx: PrivilegeObjectTypeContext) => void;
    /**
     * Enter a parse tree produced by the `v57`
     * labeled alternative in `MySqlPredictParser.setPasswordStatement`.
     * @param ctx the parse tree
     */
    enterV57?: (ctx: V57Context) => void;
    /**
     * Exit a parse tree produced by the `v57`
     * labeled alternative in `MySqlPredictParser.setPasswordStatement`.
     * @param ctx the parse tree
     */
    exitV57?: (ctx: V57Context) => void;
    /**
     * Enter a parse tree produced by the `v80`
     * labeled alternative in `MySqlPredictParser.setPasswordStatement`.
     * @param ctx the parse tree
     */
    enterV80?: (ctx: V80Context) => void;
    /**
     * Exit a parse tree produced by the `v80`
     * labeled alternative in `MySqlPredictParser.setPasswordStatement`.
     * @param ctx the parse tree
     */
    exitV80?: (ctx: V80Context) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userSpecification`.
     * @param ctx the parse tree
     */
    enterUserSpecification?: (ctx: UserSpecificationContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userSpecification`.
     * @param ctx the parse tree
     */
    exitUserSpecification?: (ctx: UserSpecificationContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.alterUserAuthOption`.
     * @param ctx the parse tree
     */
    enterAlterUserAuthOption?: (ctx: AlterUserAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.alterUserAuthOption`.
     * @param ctx the parse tree
     */
    exitAlterUserAuthOption?: (ctx: AlterUserAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createUserAuthOption`.
     * @param ctx the parse tree
     */
    enterCreateUserAuthOption?: (ctx: CreateUserAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createUserAuthOption`.
     * @param ctx the parse tree
     */
    exitCreateUserAuthOption?: (ctx: CreateUserAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createUserInitialAuthOption`.
     * @param ctx the parse tree
     */
    enterCreateUserInitialAuthOption?: (ctx: CreateUserInitialAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createUserInitialAuthOption`.
     * @param ctx the parse tree
     */
    exitCreateUserInitialAuthOption?: (ctx: CreateUserInitialAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by the `hashAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    enterHashAuthOption?: (ctx: HashAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by the `hashAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    exitHashAuthOption?: (ctx: HashAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by the `randomAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    enterRandomAuthOption?: (ctx: RandomAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by the `randomAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    exitRandomAuthOption?: (ctx: RandomAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by the `stringAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    enterStringAuthOption?: (ctx: StringAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by the `stringAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    exitStringAuthOption?: (ctx: StringAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by the `moduleAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    enterModuleAuthOption?: (ctx: ModuleAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by the `moduleAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    exitModuleAuthOption?: (ctx: ModuleAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by the `simpleAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    enterSimpleAuthOption?: (ctx: SimpleAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by the `simpleAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     */
    exitSimpleAuthOption?: (ctx: SimpleAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.authOptionClause`.
     * @param ctx the parse tree
     */
    enterAuthOptionClause?: (ctx: AuthOptionClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.authOptionClause`.
     * @param ctx the parse tree
     */
    exitAuthOptionClause?: (ctx: AuthOptionClauseContext) => void;
    /**
     * Enter a parse tree produced by the `module`
     * labeled alternative in `MySqlPredictParser.authenticationRule`.
     * @param ctx the parse tree
     */
    enterModule?: (ctx: ModuleContext) => void;
    /**
     * Exit a parse tree produced by the `module`
     * labeled alternative in `MySqlPredictParser.authenticationRule`.
     * @param ctx the parse tree
     */
    exitModule?: (ctx: ModuleContext) => void;
    /**
     * Enter a parse tree produced by the `passwordModuleOption`
     * labeled alternative in `MySqlPredictParser.authenticationRule`.
     * @param ctx the parse tree
     */
    enterPasswordModuleOption?: (ctx: PasswordModuleOptionContext) => void;
    /**
     * Exit a parse tree produced by the `passwordModuleOption`
     * labeled alternative in `MySqlPredictParser.authenticationRule`.
     * @param ctx the parse tree
     */
    exitPasswordModuleOption?: (ctx: PasswordModuleOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tlsOption`.
     * @param ctx the parse tree
     */
    enterTlsOption?: (ctx: TlsOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tlsOption`.
     * @param ctx the parse tree
     */
    exitTlsOption?: (ctx: TlsOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userResourceOption`.
     * @param ctx the parse tree
     */
    enterUserResourceOption?: (ctx: UserResourceOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userResourceOption`.
     * @param ctx the parse tree
     */
    exitUserResourceOption?: (ctx: UserResourceOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userPasswordOption`.
     * @param ctx the parse tree
     */
    enterUserPasswordOption?: (ctx: UserPasswordOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userPasswordOption`.
     * @param ctx the parse tree
     */
    exitUserPasswordOption?: (ctx: UserPasswordOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userLockOption`.
     * @param ctx the parse tree
     */
    enterUserLockOption?: (ctx: UserLockOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userLockOption`.
     * @param ctx the parse tree
     */
    exitUserLockOption?: (ctx: UserLockOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.factorAuthOption`.
     * @param ctx the parse tree
     */
    enterFactorAuthOption?: (ctx: FactorAuthOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.factorAuthOption`.
     * @param ctx the parse tree
     */
    exitFactorAuthOption?: (ctx: FactorAuthOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.registrationOption`.
     * @param ctx the parse tree
     */
    enterRegistrationOption?: (ctx: RegistrationOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.registrationOption`.
     * @param ctx the parse tree
     */
    exitRegistrationOption?: (ctx: RegistrationOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.factor`.
     * @param ctx the parse tree
     */
    enterFactor?: (ctx: FactorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.factor`.
     * @param ctx the parse tree
     */
    exitFactor?: (ctx: FactorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.privelegeClause`.
     * @param ctx the parse tree
     */
    enterPrivelegeClause?: (ctx: PrivelegeClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.privelegeClause`.
     * @param ctx the parse tree
     */
    exitPrivelegeClause?: (ctx: PrivelegeClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.privilege`.
     * @param ctx the parse tree
     */
    enterPrivilege?: (ctx: PrivilegeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.privilege`.
     * @param ctx the parse tree
     */
    exitPrivilege?: (ctx: PrivilegeContext) => void;
    /**
     * Enter a parse tree produced by the `currentSchemaPriviLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    enterCurrentSchemaPriviLevel?: (ctx: CurrentSchemaPriviLevelContext) => void;
    /**
     * Exit a parse tree produced by the `currentSchemaPriviLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    exitCurrentSchemaPriviLevel?: (ctx: CurrentSchemaPriviLevelContext) => void;
    /**
     * Enter a parse tree produced by the `globalPrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    enterGlobalPrivLevel?: (ctx: GlobalPrivLevelContext) => void;
    /**
     * Exit a parse tree produced by the `globalPrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    exitGlobalPrivLevel?: (ctx: GlobalPrivLevelContext) => void;
    /**
     * Enter a parse tree produced by the `definiteSchemaPrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    enterDefiniteSchemaPrivLevel?: (ctx: DefiniteSchemaPrivLevelContext) => void;
    /**
     * Exit a parse tree produced by the `definiteSchemaPrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    exitDefiniteSchemaPrivLevel?: (ctx: DefiniteSchemaPrivLevelContext) => void;
    /**
     * Enter a parse tree produced by the `definiteFullTablePrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    enterDefiniteFullTablePrivLevel?: (ctx: DefiniteFullTablePrivLevelContext) => void;
    /**
     * Exit a parse tree produced by the `definiteFullTablePrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    exitDefiniteFullTablePrivLevel?: (ctx: DefiniteFullTablePrivLevelContext) => void;
    /**
     * Enter a parse tree produced by the `definiteFullTablePrivLevel2`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    enterDefiniteFullTablePrivLevel2?: (ctx: DefiniteFullTablePrivLevel2Context) => void;
    /**
     * Exit a parse tree produced by the `definiteFullTablePrivLevel2`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    exitDefiniteFullTablePrivLevel2?: (ctx: DefiniteFullTablePrivLevel2Context) => void;
    /**
     * Enter a parse tree produced by the `definiteTablePrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    enterDefiniteTablePrivLevel?: (ctx: DefiniteTablePrivLevelContext) => void;
    /**
     * Exit a parse tree produced by the `definiteTablePrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     */
    exitDefiniteTablePrivLevel?: (ctx: DefiniteTablePrivLevelContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.renameUserClause`.
     * @param ctx the parse tree
     */
    enterRenameUserClause?: (ctx: RenameUserClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.renameUserClause`.
     * @param ctx the parse tree
     */
    exitRenameUserClause?: (ctx: RenameUserClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.analyzeTable`.
     * @param ctx the parse tree
     */
    enterAnalyzeTable?: (ctx: AnalyzeTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.analyzeTable`.
     * @param ctx the parse tree
     */
    exitAnalyzeTable?: (ctx: AnalyzeTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.checkTable`.
     * @param ctx the parse tree
     */
    enterCheckTable?: (ctx: CheckTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.checkTable`.
     * @param ctx the parse tree
     */
    exitCheckTable?: (ctx: CheckTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.checksumTable`.
     * @param ctx the parse tree
     */
    enterChecksumTable?: (ctx: ChecksumTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.checksumTable`.
     * @param ctx the parse tree
     */
    exitChecksumTable?: (ctx: ChecksumTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.optimizeTable`.
     * @param ctx the parse tree
     */
    enterOptimizeTable?: (ctx: OptimizeTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.optimizeTable`.
     * @param ctx the parse tree
     */
    exitOptimizeTable?: (ctx: OptimizeTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.repairTable`.
     * @param ctx the parse tree
     */
    enterRepairTable?: (ctx: RepairTableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.repairTable`.
     * @param ctx the parse tree
     */
    exitRepairTable?: (ctx: RepairTableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableActionOption`.
     * @param ctx the parse tree
     */
    enterTableActionOption?: (ctx: TableActionOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableActionOption`.
     * @param ctx the parse tree
     */
    exitTableActionOption?: (ctx: TableActionOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.checkTableOption`.
     * @param ctx the parse tree
     */
    enterCheckTableOption?: (ctx: CheckTableOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.checkTableOption`.
     * @param ctx the parse tree
     */
    exitCheckTableOption?: (ctx: CheckTableOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.createFunction`.
     * @param ctx the parse tree
     */
    enterCreateFunction?: (ctx: CreateFunctionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.createFunction`.
     * @param ctx the parse tree
     */
    exitCreateFunction?: (ctx: CreateFunctionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.installComponent`.
     * @param ctx the parse tree
     */
    enterInstallComponent?: (ctx: InstallComponentContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.installComponent`.
     * @param ctx the parse tree
     */
    exitInstallComponent?: (ctx: InstallComponentContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.variableExpr`.
     * @param ctx the parse tree
     */
    enterVariableExpr?: (ctx: VariableExprContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.variableExpr`.
     * @param ctx the parse tree
     */
    exitVariableExpr?: (ctx: VariableExprContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.uninstallComponent`.
     * @param ctx the parse tree
     */
    enterUninstallComponent?: (ctx: UninstallComponentContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.uninstallComponent`.
     * @param ctx the parse tree
     */
    exitUninstallComponent?: (ctx: UninstallComponentContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.installPlugin`.
     * @param ctx the parse tree
     */
    enterInstallPlugin?: (ctx: InstallPluginContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.installPlugin`.
     * @param ctx the parse tree
     */
    exitInstallPlugin?: (ctx: InstallPluginContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.uninstallPlugin`.
     * @param ctx the parse tree
     */
    enterUninstallPlugin?: (ctx: UninstallPluginContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.uninstallPlugin`.
     * @param ctx the parse tree
     */
    exitUninstallPlugin?: (ctx: UninstallPluginContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.cloneStatement`.
     * @param ctx the parse tree
     */
    enterCloneStatement?: (ctx: CloneStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.cloneStatement`.
     * @param ctx the parse tree
     */
    exitCloneStatement?: (ctx: CloneStatementContext) => void;
    /**
     * Enter a parse tree produced by the `setVariable`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetVariable?: (ctx: SetVariableContext) => void;
    /**
     * Exit a parse tree produced by the `setVariable`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetVariable?: (ctx: SetVariableContext) => void;
    /**
     * Enter a parse tree produced by the `setCharset`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetCharset?: (ctx: SetCharsetContext) => void;
    /**
     * Exit a parse tree produced by the `setCharset`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetCharset?: (ctx: SetCharsetContext) => void;
    /**
     * Enter a parse tree produced by the `setNames`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetNames?: (ctx: SetNamesContext) => void;
    /**
     * Exit a parse tree produced by the `setNames`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetNames?: (ctx: SetNamesContext) => void;
    /**
     * Enter a parse tree produced by the `setPassword`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetPassword?: (ctx: SetPasswordContext) => void;
    /**
     * Exit a parse tree produced by the `setPassword`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetPassword?: (ctx: SetPasswordContext) => void;
    /**
     * Enter a parse tree produced by the `setTransaction`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetTransaction?: (ctx: SetTransactionContext) => void;
    /**
     * Exit a parse tree produced by the `setTransaction`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetTransaction?: (ctx: SetTransactionContext) => void;
    /**
     * Enter a parse tree produced by the `setAutocommit`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetAutocommit?: (ctx: SetAutocommitContext) => void;
    /**
     * Exit a parse tree produced by the `setAutocommit`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetAutocommit?: (ctx: SetAutocommitContext) => void;
    /**
     * Enter a parse tree produced by the `setNewValueInsideTrigger`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    enterSetNewValueInsideTrigger?: (ctx: SetNewValueInsideTriggerContext) => void;
    /**
     * Exit a parse tree produced by the `setNewValueInsideTrigger`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     */
    exitSetNewValueInsideTrigger?: (ctx: SetNewValueInsideTriggerContext) => void;
    /**
     * Enter a parse tree produced by the `showMasterLogs`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowMasterLogs?: (ctx: ShowMasterLogsContext) => void;
    /**
     * Exit a parse tree produced by the `showMasterLogs`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowMasterLogs?: (ctx: ShowMasterLogsContext) => void;
    /**
     * Enter a parse tree produced by the `showLogEvents`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowLogEvents?: (ctx: ShowLogEventsContext) => void;
    /**
     * Exit a parse tree produced by the `showLogEvents`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowLogEvents?: (ctx: ShowLogEventsContext) => void;
    /**
     * Enter a parse tree produced by the `showObjectFilter`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowObjectFilter?: (ctx: ShowObjectFilterContext) => void;
    /**
     * Exit a parse tree produced by the `showObjectFilter`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowObjectFilter?: (ctx: ShowObjectFilterContext) => void;
    /**
     * Enter a parse tree produced by the `showColumns`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowColumns?: (ctx: ShowColumnsContext) => void;
    /**
     * Exit a parse tree produced by the `showColumns`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowColumns?: (ctx: ShowColumnsContext) => void;
    /**
     * Enter a parse tree produced by the `showCreateDb`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCreateDb?: (ctx: ShowCreateDbContext) => void;
    /**
     * Exit a parse tree produced by the `showCreateDb`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCreateDb?: (ctx: ShowCreateDbContext) => void;
    /**
     * Enter a parse tree produced by the `showCreateFullIdObject`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCreateFullIdObject?: (ctx: ShowCreateFullIdObjectContext) => void;
    /**
     * Exit a parse tree produced by the `showCreateFullIdObject`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCreateFullIdObject?: (ctx: ShowCreateFullIdObjectContext) => void;
    /**
     * Enter a parse tree produced by the `showCreateFunction`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCreateFunction?: (ctx: ShowCreateFunctionContext) => void;
    /**
     * Exit a parse tree produced by the `showCreateFunction`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCreateFunction?: (ctx: ShowCreateFunctionContext) => void;
    /**
     * Enter a parse tree produced by the `showCreateView`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCreateView?: (ctx: ShowCreateViewContext) => void;
    /**
     * Exit a parse tree produced by the `showCreateView`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCreateView?: (ctx: ShowCreateViewContext) => void;
    /**
     * Enter a parse tree produced by the `showCreateTable`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCreateTable?: (ctx: ShowCreateTableContext) => void;
    /**
     * Exit a parse tree produced by the `showCreateTable`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCreateTable?: (ctx: ShowCreateTableContext) => void;
    /**
     * Enter a parse tree produced by the `showCreateUser`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCreateUser?: (ctx: ShowCreateUserContext) => void;
    /**
     * Exit a parse tree produced by the `showCreateUser`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCreateUser?: (ctx: ShowCreateUserContext) => void;
    /**
     * Enter a parse tree produced by the `showEngine`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowEngine?: (ctx: ShowEngineContext) => void;
    /**
     * Exit a parse tree produced by the `showEngine`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowEngine?: (ctx: ShowEngineContext) => void;
    /**
     * Enter a parse tree produced by the `showGlobalInfo`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowGlobalInfo?: (ctx: ShowGlobalInfoContext) => void;
    /**
     * Exit a parse tree produced by the `showGlobalInfo`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowGlobalInfo?: (ctx: ShowGlobalInfoContext) => void;
    /**
     * Enter a parse tree produced by the `showErrors`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowErrors?: (ctx: ShowErrorsContext) => void;
    /**
     * Exit a parse tree produced by the `showErrors`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowErrors?: (ctx: ShowErrorsContext) => void;
    /**
     * Enter a parse tree produced by the `showCountErrors`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowCountErrors?: (ctx: ShowCountErrorsContext) => void;
    /**
     * Exit a parse tree produced by the `showCountErrors`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowCountErrors?: (ctx: ShowCountErrorsContext) => void;
    /**
     * Enter a parse tree produced by the `showSchemaFilter`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowSchemaFilter?: (ctx: ShowSchemaFilterContext) => void;
    /**
     * Exit a parse tree produced by the `showSchemaFilter`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowSchemaFilter?: (ctx: ShowSchemaFilterContext) => void;
    /**
     * Enter a parse tree produced by the `showPercedureCode`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowPercedureCode?: (ctx: ShowPercedureCodeContext) => void;
    /**
     * Exit a parse tree produced by the `showPercedureCode`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowPercedureCode?: (ctx: ShowPercedureCodeContext) => void;
    /**
     * Enter a parse tree produced by the `showFunctionCode`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowFunctionCode?: (ctx: ShowFunctionCodeContext) => void;
    /**
     * Exit a parse tree produced by the `showFunctionCode`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowFunctionCode?: (ctx: ShowFunctionCodeContext) => void;
    /**
     * Enter a parse tree produced by the `showGrants`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowGrants?: (ctx: ShowGrantsContext) => void;
    /**
     * Exit a parse tree produced by the `showGrants`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowGrants?: (ctx: ShowGrantsContext) => void;
    /**
     * Enter a parse tree produced by the `showIndexes`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowIndexes?: (ctx: ShowIndexesContext) => void;
    /**
     * Exit a parse tree produced by the `showIndexes`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowIndexes?: (ctx: ShowIndexesContext) => void;
    /**
     * Enter a parse tree produced by the `showOpenTables`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowOpenTables?: (ctx: ShowOpenTablesContext) => void;
    /**
     * Exit a parse tree produced by the `showOpenTables`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowOpenTables?: (ctx: ShowOpenTablesContext) => void;
    /**
     * Enter a parse tree produced by the `showProfile`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowProfile?: (ctx: ShowProfileContext) => void;
    /**
     * Exit a parse tree produced by the `showProfile`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowProfile?: (ctx: ShowProfileContext) => void;
    /**
     * Enter a parse tree produced by the `showSlaveStatus`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowSlaveStatus?: (ctx: ShowSlaveStatusContext) => void;
    /**
     * Exit a parse tree produced by the `showSlaveStatus`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowSlaveStatus?: (ctx: ShowSlaveStatusContext) => void;
    /**
     * Enter a parse tree produced by the `showReplicas`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    enterShowReplicas?: (ctx: ShowReplicasContext) => void;
    /**
     * Exit a parse tree produced by the `showReplicas`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     */
    exitShowReplicas?: (ctx: ShowReplicasContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.variableClause`.
     * @param ctx the parse tree
     */
    enterVariableClause?: (ctx: VariableClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.variableClause`.
     * @param ctx the parse tree
     */
    exitVariableClause?: (ctx: VariableClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.showCommonEntity`.
     * @param ctx the parse tree
     */
    enterShowCommonEntity?: (ctx: ShowCommonEntityContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.showCommonEntity`.
     * @param ctx the parse tree
     */
    exitShowCommonEntity?: (ctx: ShowCommonEntityContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.showFilter`.
     * @param ctx the parse tree
     */
    enterShowFilter?: (ctx: ShowFilterContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.showFilter`.
     * @param ctx the parse tree
     */
    exitShowFilter?: (ctx: ShowFilterContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.showGlobalInfoClause`.
     * @param ctx the parse tree
     */
    enterShowGlobalInfoClause?: (ctx: ShowGlobalInfoClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.showGlobalInfoClause`.
     * @param ctx the parse tree
     */
    exitShowGlobalInfoClause?: (ctx: ShowGlobalInfoClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.showSchemaEntity`.
     * @param ctx the parse tree
     */
    enterShowSchemaEntity?: (ctx: ShowSchemaEntityContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.showSchemaEntity`.
     * @param ctx the parse tree
     */
    exitShowSchemaEntity?: (ctx: ShowSchemaEntityContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.showProfileType`.
     * @param ctx the parse tree
     */
    enterShowProfileType?: (ctx: ShowProfileTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.showProfileType`.
     * @param ctx the parse tree
     */
    exitShowProfileType?: (ctx: ShowProfileTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.binlogStatement`.
     * @param ctx the parse tree
     */
    enterBinlogStatement?: (ctx: BinlogStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.binlogStatement`.
     * @param ctx the parse tree
     */
    exitBinlogStatement?: (ctx: BinlogStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.cacheIndexStatement`.
     * @param ctx the parse tree
     */
    enterCacheIndexStatement?: (ctx: CacheIndexStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.cacheIndexStatement`.
     * @param ctx the parse tree
     */
    exitCacheIndexStatement?: (ctx: CacheIndexStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.flushStatement`.
     * @param ctx the parse tree
     */
    enterFlushStatement?: (ctx: FlushStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.flushStatement`.
     * @param ctx the parse tree
     */
    exitFlushStatement?: (ctx: FlushStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.killStatement`.
     * @param ctx the parse tree
     */
    enterKillStatement?: (ctx: KillStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.killStatement`.
     * @param ctx the parse tree
     */
    exitKillStatement?: (ctx: KillStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.loadIndexIntoCache`.
     * @param ctx the parse tree
     */
    enterLoadIndexIntoCache?: (ctx: LoadIndexIntoCacheContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.loadIndexIntoCache`.
     * @param ctx the parse tree
     */
    exitLoadIndexIntoCache?: (ctx: LoadIndexIntoCacheContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.resetStatement`.
     * @param ctx the parse tree
     */
    enterResetStatement?: (ctx: ResetStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.resetStatement`.
     * @param ctx the parse tree
     */
    exitResetStatement?: (ctx: ResetStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.resetOption`.
     * @param ctx the parse tree
     */
    enterResetOption?: (ctx: ResetOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.resetOption`.
     * @param ctx the parse tree
     */
    exitResetOption?: (ctx: ResetOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.resetPersist`.
     * @param ctx the parse tree
     */
    enterResetPersist?: (ctx: ResetPersistContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.resetPersist`.
     * @param ctx the parse tree
     */
    exitResetPersist?: (ctx: ResetPersistContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.resetAllChannel`.
     * @param ctx the parse tree
     */
    enterResetAllChannel?: (ctx: ResetAllChannelContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.resetAllChannel`.
     * @param ctx the parse tree
     */
    exitResetAllChannel?: (ctx: ResetAllChannelContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.reStartStatement`.
     * @param ctx the parse tree
     */
    enterReStartStatement?: (ctx: ReStartStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.reStartStatement`.
     * @param ctx the parse tree
     */
    exitReStartStatement?: (ctx: ReStartStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.shutdownStatement`.
     * @param ctx the parse tree
     */
    enterShutdownStatement?: (ctx: ShutdownStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.shutdownStatement`.
     * @param ctx the parse tree
     */
    exitShutdownStatement?: (ctx: ShutdownStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableIndex`.
     * @param ctx the parse tree
     */
    enterTableIndex?: (ctx: TableIndexContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableIndex`.
     * @param ctx the parse tree
     */
    exitTableIndex?: (ctx: TableIndexContext) => void;
    /**
     * Enter a parse tree produced by the `simpleFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     */
    enterSimpleFlushOption?: (ctx: SimpleFlushOptionContext) => void;
    /**
     * Exit a parse tree produced by the `simpleFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     */
    exitSimpleFlushOption?: (ctx: SimpleFlushOptionContext) => void;
    /**
     * Enter a parse tree produced by the `channelFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     */
    enterChannelFlushOption?: (ctx: ChannelFlushOptionContext) => void;
    /**
     * Exit a parse tree produced by the `channelFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     */
    exitChannelFlushOption?: (ctx: ChannelFlushOptionContext) => void;
    /**
     * Enter a parse tree produced by the `tableFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     */
    enterTableFlushOption?: (ctx: TableFlushOptionContext) => void;
    /**
     * Exit a parse tree produced by the `tableFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     */
    exitTableFlushOption?: (ctx: TableFlushOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.flushTableOption`.
     * @param ctx the parse tree
     */
    enterFlushTableOption?: (ctx: FlushTableOptionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.flushTableOption`.
     * @param ctx the parse tree
     */
    exitFlushTableOption?: (ctx: FlushTableOptionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.loadedTableIndexes`.
     * @param ctx the parse tree
     */
    enterLoadedTableIndexes?: (ctx: LoadedTableIndexesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.loadedTableIndexes`.
     * @param ctx the parse tree
     */
    exitLoadedTableIndexes?: (ctx: LoadedTableIndexesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.simpleDescribeStatement`.
     * @param ctx the parse tree
     */
    enterSimpleDescribeStatement?: (ctx: SimpleDescribeStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.simpleDescribeStatement`.
     * @param ctx the parse tree
     */
    exitSimpleDescribeStatement?: (ctx: SimpleDescribeStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.fullDescribeStatement`.
     * @param ctx the parse tree
     */
    enterFullDescribeStatement?: (ctx: FullDescribeStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.fullDescribeStatement`.
     * @param ctx the parse tree
     */
    exitFullDescribeStatement?: (ctx: FullDescribeStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.analyzeDescribeStatement`.
     * @param ctx the parse tree
     */
    enterAnalyzeDescribeStatement?: (ctx: AnalyzeDescribeStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.analyzeDescribeStatement`.
     * @param ctx the parse tree
     */
    exitAnalyzeDescribeStatement?: (ctx: AnalyzeDescribeStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.helpStatement`.
     * @param ctx the parse tree
     */
    enterHelpStatement?: (ctx: HelpStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.helpStatement`.
     * @param ctx the parse tree
     */
    exitHelpStatement?: (ctx: HelpStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.useStatement`.
     * @param ctx the parse tree
     */
    enterUseStatement?: (ctx: UseStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.useStatement`.
     * @param ctx the parse tree
     */
    exitUseStatement?: (ctx: UseStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.signalStatement`.
     * @param ctx the parse tree
     */
    enterSignalStatement?: (ctx: SignalStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.signalStatement`.
     * @param ctx the parse tree
     */
    exitSignalStatement?: (ctx: SignalStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.resignalStatement`.
     * @param ctx the parse tree
     */
    enterResignalStatement?: (ctx: ResignalStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.resignalStatement`.
     * @param ctx the parse tree
     */
    exitResignalStatement?: (ctx: ResignalStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.signalConditionInformation`.
     * @param ctx the parse tree
     */
    enterSignalConditionInformation?: (ctx: SignalConditionInformationContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.signalConditionInformation`.
     * @param ctx the parse tree
     */
    exitSignalConditionInformation?: (ctx: SignalConditionInformationContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.withStatement`.
     * @param ctx the parse tree
     */
    enterWithStatement?: (ctx: WithStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.withStatement`.
     * @param ctx the parse tree
     */
    exitWithStatement?: (ctx: WithStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableStatement`.
     * @param ctx the parse tree
     */
    enterTableStatement?: (ctx: TableStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableStatement`.
     * @param ctx the parse tree
     */
    exitTableStatement?: (ctx: TableStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.diagnosticsStatement`.
     * @param ctx the parse tree
     */
    enterDiagnosticsStatement?: (ctx: DiagnosticsStatementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.diagnosticsStatement`.
     * @param ctx the parse tree
     */
    exitDiagnosticsStatement?: (ctx: DiagnosticsStatementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.diagnosticsConditionInformationName`.
     * @param ctx the parse tree
     */
    enterDiagnosticsConditionInformationName?: (ctx: DiagnosticsConditionInformationNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.diagnosticsConditionInformationName`.
     * @param ctx the parse tree
     */
    exitDiagnosticsConditionInformationName?: (ctx: DiagnosticsConditionInformationNameContext) => void;
    /**
     * Enter a parse tree produced by the `describeStatements`
     * labeled alternative in `MySqlPredictParser.describeObjectClause`.
     * @param ctx the parse tree
     */
    enterDescribeStatements?: (ctx: DescribeStatementsContext) => void;
    /**
     * Exit a parse tree produced by the `describeStatements`
     * labeled alternative in `MySqlPredictParser.describeObjectClause`.
     * @param ctx the parse tree
     */
    exitDescribeStatements?: (ctx: DescribeStatementsContext) => void;
    /**
     * Enter a parse tree produced by the `describeConnection`
     * labeled alternative in `MySqlPredictParser.describeObjectClause`.
     * @param ctx the parse tree
     */
    enterDescribeConnection?: (ctx: DescribeConnectionContext) => void;
    /**
     * Exit a parse tree produced by the `describeConnection`
     * labeled alternative in `MySqlPredictParser.describeObjectClause`.
     * @param ctx the parse tree
     */
    exitDescribeConnection?: (ctx: DescribeConnectionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.databaseNameCreate`.
     * @param ctx the parse tree
     */
    enterDatabaseNameCreate?: (ctx: DatabaseNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.databaseNameCreate`.
     * @param ctx the parse tree
     */
    exitDatabaseNameCreate?: (ctx: DatabaseNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.databaseName`.
     * @param ctx the parse tree
     */
    enterDatabaseName?: (ctx: DatabaseNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.databaseName`.
     * @param ctx the parse tree
     */
    exitDatabaseName?: (ctx: DatabaseNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.functionNameCreate`.
     * @param ctx the parse tree
     */
    enterFunctionNameCreate?: (ctx: FunctionNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.functionNameCreate`.
     * @param ctx the parse tree
     */
    exitFunctionNameCreate?: (ctx: FunctionNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.functionName`.
     * @param ctx the parse tree
     */
    enterFunctionName?: (ctx: FunctionNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.functionName`.
     * @param ctx the parse tree
     */
    exitFunctionName?: (ctx: FunctionNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.viewNameCreate`.
     * @param ctx the parse tree
     */
    enterViewNameCreate?: (ctx: ViewNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.viewNameCreate`.
     * @param ctx the parse tree
     */
    exitViewNameCreate?: (ctx: ViewNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.viewName`.
     * @param ctx the parse tree
     */
    enterViewName?: (ctx: ViewNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.viewName`.
     * @param ctx the parse tree
     */
    exitViewName?: (ctx: ViewNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexNameCreate`.
     * @param ctx the parse tree
     */
    enterIndexNameCreate?: (ctx: IndexNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexNameCreate`.
     * @param ctx the parse tree
     */
    exitIndexNameCreate?: (ctx: IndexNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexNames`.
     * @param ctx the parse tree
     */
    enterIndexNames?: (ctx: IndexNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexNames`.
     * @param ctx the parse tree
     */
    exitIndexNames?: (ctx: IndexNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexName`.
     * @param ctx the parse tree
     */
    enterIndexName?: (ctx: IndexNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexName`.
     * @param ctx the parse tree
     */
    exitIndexName?: (ctx: IndexNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.groupNameCreate`.
     * @param ctx the parse tree
     */
    enterGroupNameCreate?: (ctx: GroupNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.groupNameCreate`.
     * @param ctx the parse tree
     */
    exitGroupNameCreate?: (ctx: GroupNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.groupName`.
     * @param ctx the parse tree
     */
    enterGroupName?: (ctx: GroupNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.groupName`.
     * @param ctx the parse tree
     */
    exitGroupName?: (ctx: GroupNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableNameCreate`.
     * @param ctx the parse tree
     */
    enterTableNameCreate?: (ctx: TableNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableNameCreate`.
     * @param ctx the parse tree
     */
    exitTableNameCreate?: (ctx: TableNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableNames`.
     * @param ctx the parse tree
     */
    enterTableNames?: (ctx: TableNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableNames`.
     * @param ctx the parse tree
     */
    exitTableNames?: (ctx: TableNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tableName`.
     * @param ctx the parse tree
     */
    enterTableName?: (ctx: TableNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tableName`.
     * @param ctx the parse tree
     */
    exitTableName?: (ctx: TableNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userOrRoleNames`.
     * @param ctx the parse tree
     */
    enterUserOrRoleNames?: (ctx: UserOrRoleNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userOrRoleNames`.
     * @param ctx the parse tree
     */
    exitUserOrRoleNames?: (ctx: UserOrRoleNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userOrRoleName`.
     * @param ctx the parse tree
     */
    enterUserOrRoleName?: (ctx: UserOrRoleNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userOrRoleName`.
     * @param ctx the parse tree
     */
    exitUserOrRoleName?: (ctx: UserOrRoleNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.columnNameCreate`.
     * @param ctx the parse tree
     */
    enterColumnNameCreate?: (ctx: ColumnNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.columnNameCreate`.
     * @param ctx the parse tree
     */
    exitColumnNameCreate?: (ctx: ColumnNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.columnNames`.
     * @param ctx the parse tree
     */
    enterColumnNames?: (ctx: ColumnNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.columnNames`.
     * @param ctx the parse tree
     */
    exitColumnNames?: (ctx: ColumnNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.columnName`.
     * @param ctx the parse tree
     */
    enterColumnName?: (ctx: ColumnNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.columnName`.
     * @param ctx the parse tree
     */
    exitColumnName?: (ctx: ColumnNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dateVariable`.
     * @param ctx the parse tree
     */
    enterDateVariable?: (ctx: DateVariableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dateVariable`.
     * @param ctx the parse tree
     */
    exitDateVariable?: (ctx: DateVariableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tablespaceNameCreate`.
     * @param ctx the parse tree
     */
    enterTablespaceNameCreate?: (ctx: TablespaceNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tablespaceNameCreate`.
     * @param ctx the parse tree
     */
    exitTablespaceNameCreate?: (ctx: TablespaceNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.tablespaceName`.
     * @param ctx the parse tree
     */
    enterTablespaceName?: (ctx: TablespaceNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.tablespaceName`.
     * @param ctx the parse tree
     */
    exitTablespaceName?: (ctx: TablespaceNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionNameCreate`.
     * @param ctx the parse tree
     */
    enterPartitionNameCreate?: (ctx: PartitionNameCreateContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionNameCreate`.
     * @param ctx the parse tree
     */
    exitPartitionNameCreate?: (ctx: PartitionNameCreateContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionNames`.
     * @param ctx the parse tree
     */
    enterPartitionNames?: (ctx: PartitionNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionNames`.
     * @param ctx the parse tree
     */
    exitPartitionNames?: (ctx: PartitionNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionName`.
     * @param ctx the parse tree
     */
    enterPartitionName?: (ctx: PartitionNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionName`.
     * @param ctx the parse tree
     */
    exitPartitionName?: (ctx: PartitionNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexColumnName`.
     * @param ctx the parse tree
     */
    enterIndexColumnName?: (ctx: IndexColumnNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexColumnName`.
     * @param ctx the parse tree
     */
    exitIndexColumnName?: (ctx: IndexColumnNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userHostPort`.
     * @param ctx the parse tree
     */
    enterUserHostPort?: (ctx: UserHostPortContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userHostPort`.
     * @param ctx the parse tree
     */
    exitUserHostPort?: (ctx: UserHostPortContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userAtHost`.
     * @param ctx the parse tree
     */
    enterUserAtHost?: (ctx: UserAtHostContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userAtHost`.
     * @param ctx the parse tree
     */
    exitUserAtHost?: (ctx: UserAtHostContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.simpleUserName`.
     * @param ctx the parse tree
     */
    enterSimpleUserName?: (ctx: SimpleUserNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.simpleUserName`.
     * @param ctx the parse tree
     */
    exitSimpleUserName?: (ctx: SimpleUserNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.hostName`.
     * @param ctx the parse tree
     */
    enterHostName?: (ctx: HostNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.hostName`.
     * @param ctx the parse tree
     */
    exitHostName?: (ctx: HostNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userName`.
     * @param ctx the parse tree
     */
    enterUserName?: (ctx: UserNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userName`.
     * @param ctx the parse tree
     */
    exitUserName?: (ctx: UserNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.mysqlVariable`.
     * @param ctx the parse tree
     */
    enterMysqlVariable?: (ctx: MysqlVariableContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.mysqlVariable`.
     * @param ctx the parse tree
     */
    exitMysqlVariable?: (ctx: MysqlVariableContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.charsetName`.
     * @param ctx the parse tree
     */
    enterCharsetName?: (ctx: CharsetNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.charsetName`.
     * @param ctx the parse tree
     */
    exitCharsetName?: (ctx: CharsetNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.collationName`.
     * @param ctx the parse tree
     */
    enterCollationName?: (ctx: CollationNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.collationName`.
     * @param ctx the parse tree
     */
    exitCollationName?: (ctx: CollationNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.engineName`.
     * @param ctx the parse tree
     */
    enterEngineName?: (ctx: EngineNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.engineName`.
     * @param ctx the parse tree
     */
    exitEngineName?: (ctx: EngineNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.engineNameBase`.
     * @param ctx the parse tree
     */
    enterEngineNameBase?: (ctx: EngineNameBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.engineNameBase`.
     * @param ctx the parse tree
     */
    exitEngineNameBase?: (ctx: EngineNameBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.uuidSet`.
     * @param ctx the parse tree
     */
    enterUuidSet?: (ctx: UuidSetContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.uuidSet`.
     * @param ctx the parse tree
     */
    exitUuidSet?: (ctx: UuidSetContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xid`.
     * @param ctx the parse tree
     */
    enterXid?: (ctx: XidContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xid`.
     * @param ctx the parse tree
     */
    exitXid?: (ctx: XidContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.xuidStringId`.
     * @param ctx the parse tree
     */
    enterXuidStringId?: (ctx: XuidStringIdContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.xuidStringId`.
     * @param ctx the parse tree
     */
    exitXuidStringId?: (ctx: XuidStringIdContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.fullId`.
     * @param ctx the parse tree
     */
    enterFullId?: (ctx: FullIdContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.fullId`.
     * @param ctx the parse tree
     */
    exitFullId?: (ctx: FullIdContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.uidList`.
     * @param ctx the parse tree
     */
    enterUidList?: (ctx: UidListContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.uidList`.
     * @param ctx the parse tree
     */
    exitUidList?: (ctx: UidListContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.uid`.
     * @param ctx the parse tree
     */
    enterUid?: (ctx: UidContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.uid`.
     * @param ctx the parse tree
     */
    exitUid?: (ctx: UidContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.simpleId`.
     * @param ctx the parse tree
     */
    enterSimpleId?: (ctx: SimpleIdContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.simpleId`.
     * @param ctx the parse tree
     */
    exitSimpleId?: (ctx: SimpleIdContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dottedId`.
     * @param ctx the parse tree
     */
    enterDottedId?: (ctx: DottedIdContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dottedId`.
     * @param ctx the parse tree
     */
    exitDottedId?: (ctx: DottedIdContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.decimalLiteral`.
     * @param ctx the parse tree
     */
    enterDecimalLiteral?: (ctx: DecimalLiteralContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.decimalLiteral`.
     * @param ctx the parse tree
     */
    exitDecimalLiteral?: (ctx: DecimalLiteralContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.fileSizeLiteral`.
     * @param ctx the parse tree
     */
    enterFileSizeLiteral?: (ctx: FileSizeLiteralContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.fileSizeLiteral`.
     * @param ctx the parse tree
     */
    exitFileSizeLiteral?: (ctx: FileSizeLiteralContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.stringLiteral`.
     * @param ctx the parse tree
     */
    enterStringLiteral?: (ctx: StringLiteralContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.stringLiteral`.
     * @param ctx the parse tree
     */
    exitStringLiteral?: (ctx: StringLiteralContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.booleanLiteral`.
     * @param ctx the parse tree
     */
    enterBooleanLiteral?: (ctx: BooleanLiteralContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.booleanLiteral`.
     * @param ctx the parse tree
     */
    exitBooleanLiteral?: (ctx: BooleanLiteralContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.hexadecimalLiteral`.
     * @param ctx the parse tree
     */
    enterHexadecimalLiteral?: (ctx: HexadecimalLiteralContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.hexadecimalLiteral`.
     * @param ctx the parse tree
     */
    exitHexadecimalLiteral?: (ctx: HexadecimalLiteralContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.nullNotnull`.
     * @param ctx the parse tree
     */
    enterNullNotnull?: (ctx: NullNotnullContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.nullNotnull`.
     * @param ctx the parse tree
     */
    exitNullNotnull?: (ctx: NullNotnullContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.constant`.
     * @param ctx the parse tree
     */
    enterConstant?: (ctx: ConstantContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.constant`.
     * @param ctx the parse tree
     */
    exitConstant?: (ctx: ConstantContext) => void;
    /**
     * Enter a parse tree produced by the `stringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterStringDataType?: (ctx: StringDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `stringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitStringDataType?: (ctx: StringDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `nationalVaryingStringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterNationalVaryingStringDataType?: (ctx: NationalVaryingStringDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `nationalVaryingStringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitNationalVaryingStringDataType?: (ctx: NationalVaryingStringDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `nationalStringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterNationalStringDataType?: (ctx: NationalStringDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `nationalStringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitNationalStringDataType?: (ctx: NationalStringDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `dimensionDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterDimensionDataType?: (ctx: DimensionDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `dimensionDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitDimensionDataType?: (ctx: DimensionDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `simpleDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterSimpleDataType?: (ctx: SimpleDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `simpleDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitSimpleDataType?: (ctx: SimpleDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `collectionDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterCollectionDataType?: (ctx: CollectionDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `collectionDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitCollectionDataType?: (ctx: CollectionDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `spatialDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterSpatialDataType?: (ctx: SpatialDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `spatialDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitSpatialDataType?: (ctx: SpatialDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `longVarcharDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterLongVarcharDataType?: (ctx: LongVarcharDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `longVarcharDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitLongVarcharDataType?: (ctx: LongVarcharDataTypeContext) => void;
    /**
     * Enter a parse tree produced by the `longVarbinaryDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    enterLongVarbinaryDataType?: (ctx: LongVarbinaryDataTypeContext) => void;
    /**
     * Exit a parse tree produced by the `longVarbinaryDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     */
    exitLongVarbinaryDataType?: (ctx: LongVarbinaryDataTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.collectionOptions`.
     * @param ctx the parse tree
     */
    enterCollectionOptions?: (ctx: CollectionOptionsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.collectionOptions`.
     * @param ctx the parse tree
     */
    exitCollectionOptions?: (ctx: CollectionOptionsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.convertedDataType`.
     * @param ctx the parse tree
     */
    enterConvertedDataType?: (ctx: ConvertedDataTypeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.convertedDataType`.
     * @param ctx the parse tree
     */
    exitConvertedDataType?: (ctx: ConvertedDataTypeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lengthOneDimension`.
     * @param ctx the parse tree
     */
    enterLengthOneDimension?: (ctx: LengthOneDimensionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lengthOneDimension`.
     * @param ctx the parse tree
     */
    exitLengthOneDimension?: (ctx: LengthOneDimensionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lengthTwoDimension`.
     * @param ctx the parse tree
     */
    enterLengthTwoDimension?: (ctx: LengthTwoDimensionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lengthTwoDimension`.
     * @param ctx the parse tree
     */
    exitLengthTwoDimension?: (ctx: LengthTwoDimensionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.lengthTwoOptionalDimension`.
     * @param ctx the parse tree
     */
    enterLengthTwoOptionalDimension?: (ctx: LengthTwoOptionalDimensionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.lengthTwoOptionalDimension`.
     * @param ctx the parse tree
     */
    exitLengthTwoOptionalDimension?: (ctx: LengthTwoOptionalDimensionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.indexColumnNames`.
     * @param ctx the parse tree
     */
    enterIndexColumnNames?: (ctx: IndexColumnNamesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.indexColumnNames`.
     * @param ctx the parse tree
     */
    exitIndexColumnNames?: (ctx: IndexColumnNamesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.expressions`.
     * @param ctx the parse tree
     */
    enterExpressions?: (ctx: ExpressionsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.expressions`.
     * @param ctx the parse tree
     */
    exitExpressions?: (ctx: ExpressionsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.valuesOrValueList`.
     * @param ctx the parse tree
     */
    enterValuesOrValueList?: (ctx: ValuesOrValueListContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.valuesOrValueList`.
     * @param ctx the parse tree
     */
    exitValuesOrValueList?: (ctx: ValuesOrValueListContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.expressionsWithDefaults`.
     * @param ctx the parse tree
     */
    enterExpressionsWithDefaults?: (ctx: ExpressionsWithDefaultsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.expressionsWithDefaults`.
     * @param ctx the parse tree
     */
    exitExpressionsWithDefaults?: (ctx: ExpressionsWithDefaultsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.expressionOrDefault`.
     * @param ctx the parse tree
     */
    enterExpressionOrDefault?: (ctx: ExpressionOrDefaultContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.expressionOrDefault`.
     * @param ctx the parse tree
     */
    exitExpressionOrDefault?: (ctx: ExpressionOrDefaultContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.constants`.
     * @param ctx the parse tree
     */
    enterConstants?: (ctx: ConstantsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.constants`.
     * @param ctx the parse tree
     */
    exitConstants?: (ctx: ConstantsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.simpleStrings`.
     * @param ctx the parse tree
     */
    enterSimpleStrings?: (ctx: SimpleStringsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.simpleStrings`.
     * @param ctx the parse tree
     */
    exitSimpleStrings?: (ctx: SimpleStringsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.userVariables`.
     * @param ctx the parse tree
     */
    enterUserVariables?: (ctx: UserVariablesContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.userVariables`.
     * @param ctx the parse tree
     */
    exitUserVariables?: (ctx: UserVariablesContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.defaultValue`.
     * @param ctx the parse tree
     */
    enterDefaultValue?: (ctx: DefaultValueContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.defaultValue`.
     * @param ctx the parse tree
     */
    exitDefaultValue?: (ctx: DefaultValueContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.currentTimestamp`.
     * @param ctx the parse tree
     */
    enterCurrentTimestamp?: (ctx: CurrentTimestampContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.currentTimestamp`.
     * @param ctx the parse tree
     */
    exitCurrentTimestamp?: (ctx: CurrentTimestampContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.ifExists`.
     * @param ctx the parse tree
     */
    enterIfExists?: (ctx: IfExistsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.ifExists`.
     * @param ctx the parse tree
     */
    exitIfExists?: (ctx: IfExistsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.ifNotExists`.
     * @param ctx the parse tree
     */
    enterIfNotExists?: (ctx: IfNotExistsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.ifNotExists`.
     * @param ctx the parse tree
     */
    exitIfNotExists?: (ctx: IfNotExistsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.orReplace`.
     * @param ctx the parse tree
     */
    enterOrReplace?: (ctx: OrReplaceContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.orReplace`.
     * @param ctx the parse tree
     */
    exitOrReplace?: (ctx: OrReplaceContext) => void;
    /**
     * Enter a parse tree produced by the `specificFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    enterSpecificFunctionCall?: (ctx: SpecificFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `specificFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    exitSpecificFunctionCall?: (ctx: SpecificFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `aggregateFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    enterAggregateFunctionCall?: (ctx: AggregateFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `aggregateFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    exitAggregateFunctionCall?: (ctx: AggregateFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `nonAggregateFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    enterNonAggregateFunctionCall?: (ctx: NonAggregateFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `nonAggregateFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    exitNonAggregateFunctionCall?: (ctx: NonAggregateFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `scalarFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    enterScalarFunctionCall?: (ctx: ScalarFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `scalarFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    exitScalarFunctionCall?: (ctx: ScalarFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `udfFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    enterUdfFunctionCall?: (ctx: UdfFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `udfFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    exitUdfFunctionCall?: (ctx: UdfFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `passwordFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    enterPasswordFunctionCall?: (ctx: PasswordFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `passwordFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     */
    exitPasswordFunctionCall?: (ctx: PasswordFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.castExpression`.
     * @param ctx the parse tree
     */
    enterCastExpression?: (ctx: CastExpressionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.castExpression`.
     * @param ctx the parse tree
     */
    exitCastExpression?: (ctx: CastExpressionContext) => void;
    /**
     * Enter a parse tree produced by the `simpleFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterSimpleFunctionCall?: (ctx: SimpleFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `simpleFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitSimpleFunctionCall?: (ctx: SimpleFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `currentUser`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterCurrentUser?: (ctx: CurrentUserContext) => void;
    /**
     * Exit a parse tree produced by the `currentUser`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitCurrentUser?: (ctx: CurrentUserContext) => void;
    /**
     * Enter a parse tree produced by the `dataTypeFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterDataTypeFunctionCall?: (ctx: DataTypeFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `dataTypeFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitDataTypeFunctionCall?: (ctx: DataTypeFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `valuesFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterValuesFunctionCall?: (ctx: ValuesFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `valuesFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitValuesFunctionCall?: (ctx: ValuesFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `caseFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterCaseFunctionCall?: (ctx: CaseFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `caseFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitCaseFunctionCall?: (ctx: CaseFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `caseExpressionFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterCaseExpressionFunctionCall?: (ctx: CaseExpressionFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `caseExpressionFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitCaseExpressionFunctionCall?: (ctx: CaseExpressionFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `charFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterCharFunctionCall?: (ctx: CharFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `charFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitCharFunctionCall?: (ctx: CharFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `positionFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterPositionFunctionCall?: (ctx: PositionFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `positionFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitPositionFunctionCall?: (ctx: PositionFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `substrFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterSubstrFunctionCall?: (ctx: SubstrFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `substrFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitSubstrFunctionCall?: (ctx: SubstrFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `trimFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterTrimFunctionCall?: (ctx: TrimFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `trimFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitTrimFunctionCall?: (ctx: TrimFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `weightFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterWeightFunctionCall?: (ctx: WeightFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `weightFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitWeightFunctionCall?: (ctx: WeightFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `extractFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterExtractFunctionCall?: (ctx: ExtractFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `extractFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitExtractFunctionCall?: (ctx: ExtractFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `getFormatFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterGetFormatFunctionCall?: (ctx: GetFormatFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `getFormatFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitGetFormatFunctionCall?: (ctx: GetFormatFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by the `jsonValueFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    enterJsonValueFunctionCall?: (ctx: JsonValueFunctionCallContext) => void;
    /**
     * Exit a parse tree produced by the `jsonValueFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     */
    exitJsonValueFunctionCall?: (ctx: JsonValueFunctionCallContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.caseFuncAlternative`.
     * @param ctx the parse tree
     */
    enterCaseFuncAlternative?: (ctx: CaseFuncAlternativeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.caseFuncAlternative`.
     * @param ctx the parse tree
     */
    exitCaseFuncAlternative?: (ctx: CaseFuncAlternativeContext) => void;
    /**
     * Enter a parse tree produced by the `levelWeightList`
     * labeled alternative in `MySqlPredictParser.levelsInWeightString`.
     * @param ctx the parse tree
     */
    enterLevelWeightList?: (ctx: LevelWeightListContext) => void;
    /**
     * Exit a parse tree produced by the `levelWeightList`
     * labeled alternative in `MySqlPredictParser.levelsInWeightString`.
     * @param ctx the parse tree
     */
    exitLevelWeightList?: (ctx: LevelWeightListContext) => void;
    /**
     * Enter a parse tree produced by the `levelWeightRange`
     * labeled alternative in `MySqlPredictParser.levelsInWeightString`.
     * @param ctx the parse tree
     */
    enterLevelWeightRange?: (ctx: LevelWeightRangeContext) => void;
    /**
     * Exit a parse tree produced by the `levelWeightRange`
     * labeled alternative in `MySqlPredictParser.levelsInWeightString`.
     * @param ctx the parse tree
     */
    exitLevelWeightRange?: (ctx: LevelWeightRangeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.levelInWeightListElement`.
     * @param ctx the parse tree
     */
    enterLevelInWeightListElement?: (ctx: LevelInWeightListElementContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.levelInWeightListElement`.
     * @param ctx the parse tree
     */
    exitLevelInWeightListElement?: (ctx: LevelInWeightListElementContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.aggregateWindowedFunction`.
     * @param ctx the parse tree
     */
    enterAggregateWindowedFunction?: (ctx: AggregateWindowedFunctionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.aggregateWindowedFunction`.
     * @param ctx the parse tree
     */
    exitAggregateWindowedFunction?: (ctx: AggregateWindowedFunctionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.nonAggregateWindowedFunction`.
     * @param ctx the parse tree
     */
    enterNonAggregateWindowedFunction?: (ctx: NonAggregateWindowedFunctionContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.nonAggregateWindowedFunction`.
     * @param ctx the parse tree
     */
    exitNonAggregateWindowedFunction?: (ctx: NonAggregateWindowedFunctionContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.overClause`.
     * @param ctx the parse tree
     */
    enterOverClause?: (ctx: OverClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.overClause`.
     * @param ctx the parse tree
     */
    exitOverClause?: (ctx: OverClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.windowSpec`.
     * @param ctx the parse tree
     */
    enterWindowSpec?: (ctx: WindowSpecContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.windowSpec`.
     * @param ctx the parse tree
     */
    exitWindowSpec?: (ctx: WindowSpecContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.windowName`.
     * @param ctx the parse tree
     */
    enterWindowName?: (ctx: WindowNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.windowName`.
     * @param ctx the parse tree
     */
    exitWindowName?: (ctx: WindowNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.frameClause`.
     * @param ctx the parse tree
     */
    enterFrameClause?: (ctx: FrameClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.frameClause`.
     * @param ctx the parse tree
     */
    exitFrameClause?: (ctx: FrameClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.frameUnits`.
     * @param ctx the parse tree
     */
    enterFrameUnits?: (ctx: FrameUnitsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.frameUnits`.
     * @param ctx the parse tree
     */
    exitFrameUnits?: (ctx: FrameUnitsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.frameExtent`.
     * @param ctx the parse tree
     */
    enterFrameExtent?: (ctx: FrameExtentContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.frameExtent`.
     * @param ctx the parse tree
     */
    exitFrameExtent?: (ctx: FrameExtentContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.frameBetween`.
     * @param ctx the parse tree
     */
    enterFrameBetween?: (ctx: FrameBetweenContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.frameBetween`.
     * @param ctx the parse tree
     */
    exitFrameBetween?: (ctx: FrameBetweenContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.frameRange`.
     * @param ctx the parse tree
     */
    enterFrameRange?: (ctx: FrameRangeContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.frameRange`.
     * @param ctx the parse tree
     */
    exitFrameRange?: (ctx: FrameRangeContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.partitionClause`.
     * @param ctx the parse tree
     */
    enterPartitionClause?: (ctx: PartitionClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.partitionClause`.
     * @param ctx the parse tree
     */
    exitPartitionClause?: (ctx: PartitionClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.scalarFunctionName`.
     * @param ctx the parse tree
     */
    enterScalarFunctionName?: (ctx: ScalarFunctionNameContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.scalarFunctionName`.
     * @param ctx the parse tree
     */
    exitScalarFunctionName?: (ctx: ScalarFunctionNameContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.passwordFunctionClause`.
     * @param ctx the parse tree
     */
    enterPasswordFunctionClause?: (ctx: PasswordFunctionClauseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.passwordFunctionClause`.
     * @param ctx the parse tree
     */
    exitPasswordFunctionClause?: (ctx: PasswordFunctionClauseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.functionArgs`.
     * @param ctx the parse tree
     */
    enterFunctionArgs?: (ctx: FunctionArgsContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.functionArgs`.
     * @param ctx the parse tree
     */
    exitFunctionArgs?: (ctx: FunctionArgsContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.functionArg`.
     * @param ctx the parse tree
     */
    enterFunctionArg?: (ctx: FunctionArgContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.functionArg`.
     * @param ctx the parse tree
     */
    exitFunctionArg?: (ctx: FunctionArgContext) => void;
    /**
     * Enter a parse tree produced by the `isExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    enterIsExpression?: (ctx: IsExpressionContext) => void;
    /**
     * Exit a parse tree produced by the `isExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    exitIsExpression?: (ctx: IsExpressionContext) => void;
    /**
     * Enter a parse tree produced by the `notExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    enterNotExpression?: (ctx: NotExpressionContext) => void;
    /**
     * Exit a parse tree produced by the `notExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    exitNotExpression?: (ctx: NotExpressionContext) => void;
    /**
     * Enter a parse tree produced by the `logicalExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    enterLogicalExpression?: (ctx: LogicalExpressionContext) => void;
    /**
     * Exit a parse tree produced by the `logicalExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    exitLogicalExpression?: (ctx: LogicalExpressionContext) => void;
    /**
     * Enter a parse tree produced by the `predicateExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    enterPredicateExpression?: (ctx: PredicateExpressionContext) => void;
    /**
     * Exit a parse tree produced by the `predicateExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     */
    exitPredicateExpression?: (ctx: PredicateExpressionContext) => void;
    /**
     * Enter a parse tree produced by the `soundsLikePredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterSoundsLikePredicate?: (ctx: SoundsLikePredicateContext) => void;
    /**
     * Exit a parse tree produced by the `soundsLikePredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitSoundsLikePredicate?: (ctx: SoundsLikePredicateContext) => void;
    /**
     * Enter a parse tree produced by the `expressionAtomPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterExpressionAtomPredicate?: (ctx: ExpressionAtomPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `expressionAtomPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitExpressionAtomPredicate?: (ctx: ExpressionAtomPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `jsonMemberOfPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterJsonMemberOfPredicate?: (ctx: JsonMemberOfPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `jsonMemberOfPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitJsonMemberOfPredicate?: (ctx: JsonMemberOfPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `binaryComparisonPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterBinaryComparisonPredicate?: (ctx: BinaryComparisonPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `binaryComparisonPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitBinaryComparisonPredicate?: (ctx: BinaryComparisonPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `inPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterInPredicate?: (ctx: InPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `inPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitInPredicate?: (ctx: InPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `betweenPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterBetweenPredicate?: (ctx: BetweenPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `betweenPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitBetweenPredicate?: (ctx: BetweenPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `isNullPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterIsNullPredicate?: (ctx: IsNullPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `isNullPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitIsNullPredicate?: (ctx: IsNullPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `likePredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterLikePredicate?: (ctx: LikePredicateContext) => void;
    /**
     * Exit a parse tree produced by the `likePredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitLikePredicate?: (ctx: LikePredicateContext) => void;
    /**
     * Enter a parse tree produced by the `regexpPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    enterRegexpPredicate?: (ctx: RegexpPredicateContext) => void;
    /**
     * Exit a parse tree produced by the `regexpPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     */
    exitRegexpPredicate?: (ctx: RegexpPredicateContext) => void;
    /**
     * Enter a parse tree produced by the `unaryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterUnaryExpressionAtom?: (ctx: UnaryExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `unaryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitUnaryExpressionAtom?: (ctx: UnaryExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `collateExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterCollateExpressionAtom?: (ctx: CollateExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `collateExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitCollateExpressionAtom?: (ctx: CollateExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `columnNameExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterColumnNameExpressionAtom?: (ctx: ColumnNameExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `columnNameExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitColumnNameExpressionAtom?: (ctx: ColumnNameExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `variableAssignExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterVariableAssignExpressionAtom?: (ctx: VariableAssignExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `variableAssignExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitVariableAssignExpressionAtom?: (ctx: VariableAssignExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `mysqlVariableExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterMysqlVariableExpressionAtom?: (ctx: MysqlVariableExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `mysqlVariableExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitMysqlVariableExpressionAtom?: (ctx: MysqlVariableExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `nestedExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterNestedExpressionAtom?: (ctx: NestedExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `nestedExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitNestedExpressionAtom?: (ctx: NestedExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `nestedRowExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterNestedRowExpressionAtom?: (ctx: NestedRowExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `nestedRowExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitNestedRowExpressionAtom?: (ctx: NestedRowExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `mathExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterMathExpressionAtom?: (ctx: MathExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `mathExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitMathExpressionAtom?: (ctx: MathExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `existsExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterExistsExpressionAtom?: (ctx: ExistsExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `existsExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitExistsExpressionAtom?: (ctx: ExistsExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `intervalExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterIntervalExpressionAtom?: (ctx: IntervalExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `intervalExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitIntervalExpressionAtom?: (ctx: IntervalExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `jsonExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterJsonExpressionAtom?: (ctx: JsonExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `jsonExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitJsonExpressionAtom?: (ctx: JsonExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `subqueryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterSubqueryExpressionAtom?: (ctx: SubqueryExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `subqueryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitSubqueryExpressionAtom?: (ctx: SubqueryExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `constantExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterConstantExpressionAtom?: (ctx: ConstantExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `constantExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitConstantExpressionAtom?: (ctx: ConstantExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `functionCallExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterFunctionCallExpressionAtom?: (ctx: FunctionCallExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `functionCallExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitFunctionCallExpressionAtom?: (ctx: FunctionCallExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `binaryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterBinaryExpressionAtom?: (ctx: BinaryExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `binaryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitBinaryExpressionAtom?: (ctx: BinaryExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by the `bitExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    enterBitExpressionAtom?: (ctx: BitExpressionAtomContext) => void;
    /**
     * Exit a parse tree produced by the `bitExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     */
    exitBitExpressionAtom?: (ctx: BitExpressionAtomContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.unaryOperator`.
     * @param ctx the parse tree
     */
    enterUnaryOperator?: (ctx: UnaryOperatorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.unaryOperator`.
     * @param ctx the parse tree
     */
    exitUnaryOperator?: (ctx: UnaryOperatorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.comparisonOperator`.
     * @param ctx the parse tree
     */
    enterComparisonOperator?: (ctx: ComparisonOperatorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.comparisonOperator`.
     * @param ctx the parse tree
     */
    exitComparisonOperator?: (ctx: ComparisonOperatorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.comparisonBase`.
     * @param ctx the parse tree
     */
    enterComparisonBase?: (ctx: ComparisonBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.comparisonBase`.
     * @param ctx the parse tree
     */
    exitComparisonBase?: (ctx: ComparisonBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.logicalOperator`.
     * @param ctx the parse tree
     */
    enterLogicalOperator?: (ctx: LogicalOperatorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.logicalOperator`.
     * @param ctx the parse tree
     */
    exitLogicalOperator?: (ctx: LogicalOperatorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.bitOperator`.
     * @param ctx the parse tree
     */
    enterBitOperator?: (ctx: BitOperatorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.bitOperator`.
     * @param ctx the parse tree
     */
    exitBitOperator?: (ctx: BitOperatorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.mathOperator`.
     * @param ctx the parse tree
     */
    enterMathOperator?: (ctx: MathOperatorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.mathOperator`.
     * @param ctx the parse tree
     */
    exitMathOperator?: (ctx: MathOperatorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.jsonOperator`.
     * @param ctx the parse tree
     */
    enterJsonOperator?: (ctx: JsonOperatorContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.jsonOperator`.
     * @param ctx the parse tree
     */
    exitJsonOperator?: (ctx: JsonOperatorContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.charsetNameBase`.
     * @param ctx the parse tree
     */
    enterCharsetNameBase?: (ctx: CharsetNameBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.charsetNameBase`.
     * @param ctx the parse tree
     */
    exitCharsetNameBase?: (ctx: CharsetNameBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.transactionLevelBase`.
     * @param ctx the parse tree
     */
    enterTransactionLevelBase?: (ctx: TransactionLevelBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.transactionLevelBase`.
     * @param ctx the parse tree
     */
    exitTransactionLevelBase?: (ctx: TransactionLevelBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.privilegesBase`.
     * @param ctx the parse tree
     */
    enterPrivilegesBase?: (ctx: PrivilegesBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.privilegesBase`.
     * @param ctx the parse tree
     */
    exitPrivilegesBase?: (ctx: PrivilegesBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.intervalTypeBase`.
     * @param ctx the parse tree
     */
    enterIntervalTypeBase?: (ctx: IntervalTypeBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.intervalTypeBase`.
     * @param ctx the parse tree
     */
    exitIntervalTypeBase?: (ctx: IntervalTypeBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.dataTypeBase`.
     * @param ctx the parse tree
     */
    enterDataTypeBase?: (ctx: DataTypeBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.dataTypeBase`.
     * @param ctx the parse tree
     */
    exitDataTypeBase?: (ctx: DataTypeBaseContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.keywordsCanBeId`.
     * @param ctx the parse tree
     */
    enterKeywordsCanBeId?: (ctx: KeywordsCanBeIdContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.keywordsCanBeId`.
     * @param ctx the parse tree
     */
    exitKeywordsCanBeId?: (ctx: KeywordsCanBeIdContext) => void;
    /**
     * Enter a parse tree produced by `MySqlPredictParser.functionNameBase`.
     * @param ctx the parse tree
     */
    enterFunctionNameBase?: (ctx: FunctionNameBaseContext) => void;
    /**
     * Exit a parse tree produced by `MySqlPredictParser.functionNameBase`.
     * @param ctx the parse tree
     */
    exitFunctionNameBase?: (ctx: FunctionNameBaseContext) => void;

    visitTerminal(node: TerminalNode): void {}
    visitErrorNode(node: ErrorNode): void {}
    enterEveryRule(node: ParserRuleContext): void {}
    exitEveryRule(node: ParserRuleContext): void {}
}

