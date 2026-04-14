// Generated from ./src/mysql/predict/MySqlPredictParser.g4 by ANTLR 4.13.1

import { AbstractParseTreeVisitor } from "antlr4ng";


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
 * This interface defines a complete generic visitor for a parse tree produced
 * by `MySqlPredictParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export class MySqlPredictParserVisitor<Result> extends AbstractParseTreeVisitor<Result> {
    /**
     * Visit a parse tree produced by `MySqlPredictParser.program`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProgram?: (ctx: ProgramContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.singleStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSingleStatement?: (ctx: SingleStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.semiSqlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSemiSqlStatement?: (ctx: SemiSqlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.sqlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSqlStatement?: (ctx: SqlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.emptyStatement_`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEmptyStatement_?: (ctx: EmptyStatement_Context) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.ddlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDdlStatement?: (ctx: DdlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dmlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDmlStatement?: (ctx: DmlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.transactionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionStatement?: (ctx: TransactionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.replicationStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplicationStatement?: (ctx: ReplicationStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.preparedStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPreparedStatement?: (ctx: PreparedStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.compoundStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompoundStatement?: (ctx: CompoundStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.administrationStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAdministrationStatement?: (ctx: AdministrationStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.utilityStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUtilityStatement?: (ctx: UtilityStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createDatabase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateDatabase?: (ctx: CreateDatabaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createEvent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateEvent?: (ctx: CreateEventContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createIndex`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateIndex?: (ctx: CreateIndexContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createLogfileGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateLogfileGroup?: (ctx: CreateLogfileGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createProcedure`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateProcedure?: (ctx: CreateProcedureContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateRole?: (ctx: CreateRoleContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createServer`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateServer?: (ctx: CreateServerContext) => Result;
    /**
     * Visit a parse tree produced by the `queryCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryCreateTable?: (ctx: QueryCreateTableContext) => Result;
    /**
     * Visit a parse tree produced by the `copyCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCopyCreateTable?: (ctx: CopyCreateTableContext) => Result;
    /**
     * Visit a parse tree produced by the `columnCreateTable`
     * labeled alternative in `MySqlPredictParser.createTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnCreateTable?: (ctx: ColumnCreateTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createTablespaceInnodb`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTablespaceInnodb?: (ctx: CreateTablespaceInnodbContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createTablespaceNdb`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTablespaceNdb?: (ctx: CreateTablespaceNdbContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createTrigger`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateTrigger?: (ctx: CreateTriggerContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.withClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithClause?: (ctx: WithClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.commonTableExpressions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCommonTableExpressions?: (ctx: CommonTableExpressionsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createView`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateView?: (ctx: CreateViewContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createDatabaseOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateDatabaseOption?: (ctx: CreateDatabaseOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.charSet`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCharSet?: (ctx: CharSetContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.currentUserExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCurrentUserExpression?: (ctx: CurrentUserExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.ownerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOwnerStatement?: (ctx: OwnerStatementContext) => Result;
    /**
     * Visit a parse tree produced by the `preciseSchedule`
     * labeled alternative in `MySqlPredictParser.scheduleExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPreciseSchedule?: (ctx: PreciseScheduleContext) => Result;
    /**
     * Visit a parse tree produced by the `intervalSchedule`
     * labeled alternative in `MySqlPredictParser.scheduleExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalSchedule?: (ctx: IntervalScheduleContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.timestampValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTimestampValue?: (ctx: TimestampValueContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.intervalExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalExpr?: (ctx: IntervalExprContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.intervalType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalType?: (ctx: IntervalTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.enableType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnableType?: (ctx: EnableTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexType?: (ctx: IndexTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexOption?: (ctx: IndexOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.procedureParameter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProcedureParameter?: (ctx: ProcedureParameterContext) => Result;
    /**
     * Visit a parse tree produced by the `routineComment`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoutineComment?: (ctx: RoutineCommentContext) => Result;
    /**
     * Visit a parse tree produced by the `routineLanguage`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoutineLanguage?: (ctx: RoutineLanguageContext) => Result;
    /**
     * Visit a parse tree produced by the `routineBehavior`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoutineBehavior?: (ctx: RoutineBehaviorContext) => Result;
    /**
     * Visit a parse tree produced by the `routineData`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoutineData?: (ctx: RoutineDataContext) => Result;
    /**
     * Visit a parse tree produced by the `routineSecurity`
     * labeled alternative in `MySqlPredictParser.routineOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoutineSecurity?: (ctx: RoutineSecurityContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.serverOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitServerOption?: (ctx: ServerOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createDefinitions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateDefinitions?: (ctx: CreateDefinitionsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateDefinition?: (ctx: CreateDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.checkConstraintDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCheckConstraintDefinition?: (ctx: CheckConstraintDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.constraintSymbol`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstraintSymbol?: (ctx: ConstraintSymbolContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.columnDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnDefinition?: (ctx: ColumnDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by the `nullColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNullColumnConstraint?: (ctx: NullColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `defaultColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefaultColumnConstraint?: (ctx: DefaultColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `visibilityColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVisibilityColumnConstraint?: (ctx: VisibilityColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `invisibilityColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInvisibilityColumnConstraint?: (ctx: InvisibilityColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `autoIncrementColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAutoIncrementColumnConstraint?: (ctx: AutoIncrementColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `primaryKeyColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrimaryKeyColumnConstraint?: (ctx: PrimaryKeyColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `uniqueKeyColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUniqueKeyColumnConstraint?: (ctx: UniqueKeyColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `commentColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCommentColumnConstraint?: (ctx: CommentColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `formatColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFormatColumnConstraint?: (ctx: FormatColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `storageColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStorageColumnConstraint?: (ctx: StorageColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `referenceColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReferenceColumnConstraint?: (ctx: ReferenceColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `collateColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCollateColumnConstraint?: (ctx: CollateColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `generatedColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGeneratedColumnConstraint?: (ctx: GeneratedColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `serialDefaultColumnConstraint`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSerialDefaultColumnConstraint?: (ctx: SerialDefaultColumnConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `checkExpr`
     * labeled alternative in `MySqlPredictParser.columnConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCheckExpr?: (ctx: CheckExprContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.referenceDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReferenceDefinition?: (ctx: ReferenceDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.referenceAction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReferenceAction?: (ctx: ReferenceActionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.referenceControlType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReferenceControlType?: (ctx: ReferenceControlTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionEngine`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionEngine?: (ctx: TableOptionEngineContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionEngineAttribute`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionEngineAttribute?: (ctx: TableOptionEngineAttributeContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionAutoextendSize`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionAutoextendSize?: (ctx: TableOptionAutoextendSizeContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionAutoIncrement`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionAutoIncrement?: (ctx: TableOptionAutoIncrementContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionAverage`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionAverage?: (ctx: TableOptionAverageContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionCharset`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionCharset?: (ctx: TableOptionCharsetContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionChecksum`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionChecksum?: (ctx: TableOptionChecksumContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionCollate`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionCollate?: (ctx: TableOptionCollateContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionComment`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionComment?: (ctx: TableOptionCommentContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionCompression`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionCompression?: (ctx: TableOptionCompressionContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionConnection`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionConnection?: (ctx: TableOptionConnectionContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionDataDirectory`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionDataDirectory?: (ctx: TableOptionDataDirectoryContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionDelay`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionDelay?: (ctx: TableOptionDelayContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionEncryption`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionEncryption?: (ctx: TableOptionEncryptionContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionPageCompressed`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionPageCompressed?: (ctx: TableOptionPageCompressedContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionPageCompressionLevel`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionPageCompressionLevel?: (ctx: TableOptionPageCompressionLevelContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionEncryptionKeyId`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionEncryptionKeyId?: (ctx: TableOptionEncryptionKeyIdContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionIndexDirectory`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionIndexDirectory?: (ctx: TableOptionIndexDirectoryContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionInsertMethod`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionInsertMethod?: (ctx: TableOptionInsertMethodContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionKeyBlockSize`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionKeyBlockSize?: (ctx: TableOptionKeyBlockSizeContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionMaxRows`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionMaxRows?: (ctx: TableOptionMaxRowsContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionMinRows`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionMinRows?: (ctx: TableOptionMinRowsContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionPackKeys`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionPackKeys?: (ctx: TableOptionPackKeysContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionPassword`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionPassword?: (ctx: TableOptionPasswordContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionRowFormat`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionRowFormat?: (ctx: TableOptionRowFormatContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionStartTransaction`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionStartTransaction?: (ctx: TableOptionStartTransactionContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionSecondaryEngineAttribute`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionSecondaryEngineAttribute?: (ctx: TableOptionSecondaryEngineAttributeContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionRecalculation`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionRecalculation?: (ctx: TableOptionRecalculationContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionPersistent`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionPersistent?: (ctx: TableOptionPersistentContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionSamplePage`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionSamplePage?: (ctx: TableOptionSamplePageContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionTablespace`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionTablespace?: (ctx: TableOptionTablespaceContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionTableType`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionTableType?: (ctx: TableOptionTableTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionTransactional`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionTransactional?: (ctx: TableOptionTransactionalContext) => Result;
    /**
     * Visit a parse tree produced by the `tableOptionUnion`
     * labeled alternative in `MySqlPredictParser.tableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableOptionUnion?: (ctx: TableOptionUnionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableType?: (ctx: TableTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tablespaceStorage`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablespaceStorage?: (ctx: TablespaceStorageContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionDefinitions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionDefinitions?: (ctx: PartitionDefinitionsContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionFunctionHash`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionFunctionHash?: (ctx: PartitionFunctionHashContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionFunctionKey`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionFunctionKey?: (ctx: PartitionFunctionKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionFunctionRange`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionFunctionRange?: (ctx: PartitionFunctionRangeContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionFunctionList`
     * labeled alternative in `MySqlPredictParser.partitionFunctionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionFunctionList?: (ctx: PartitionFunctionListContext) => Result;
    /**
     * Visit a parse tree produced by the `subPartitionFunctionHash`
     * labeled alternative in `MySqlPredictParser.subpartitionFunctionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubPartitionFunctionHash?: (ctx: SubPartitionFunctionHashContext) => Result;
    /**
     * Visit a parse tree produced by the `subPartitionFunctionKey`
     * labeled alternative in `MySqlPredictParser.subpartitionFunctionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubPartitionFunctionKey?: (ctx: SubPartitionFunctionKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionComparison`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionComparison?: (ctx: PartitionComparisonContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionListAtom`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionListAtom?: (ctx: PartitionListAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionListVector`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionListVector?: (ctx: PartitionListVectorContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionSimple`
     * labeled alternative in `MySqlPredictParser.partitionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionSimple?: (ctx: PartitionSimpleContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionDefinerAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionDefinerAtom?: (ctx: PartitionDefinerAtomContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionDefinerVector`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionDefinerVector?: (ctx: PartitionDefinerVectorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.subpartitionDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubpartitionDefinition?: (ctx: SubpartitionDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionEngine`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionEngine?: (ctx: PartitionOptionEngineContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionComment`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionComment?: (ctx: PartitionOptionCommentContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionDataDirectory`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionDataDirectory?: (ctx: PartitionOptionDataDirectoryContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionIndexDirectory`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionIndexDirectory?: (ctx: PartitionOptionIndexDirectoryContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionMaxRows`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionMaxRows?: (ctx: PartitionOptionMaxRowsContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionMinRows`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionMinRows?: (ctx: PartitionOptionMinRowsContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionTablespace`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionTablespace?: (ctx: PartitionOptionTablespaceContext) => Result;
    /**
     * Visit a parse tree produced by the `partitionOptionNodeGroup`
     * labeled alternative in `MySqlPredictParser.partitionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionOptionNodeGroup?: (ctx: PartitionOptionNodeGroupContext) => Result;
    /**
     * Visit a parse tree produced by the `alterSimpleDatabase`
     * labeled alternative in `MySqlPredictParser.alterDatabase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterSimpleDatabase?: (ctx: AlterSimpleDatabaseContext) => Result;
    /**
     * Visit a parse tree produced by the `alterUpgradeName`
     * labeled alternative in `MySqlPredictParser.alterDatabase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterUpgradeName?: (ctx: AlterUpgradeNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterEvent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterEvent?: (ctx: AlterEventContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterFunction?: (ctx: AlterFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterInstance`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterInstance?: (ctx: AlterInstanceContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterLogfileGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterLogfileGroup?: (ctx: AlterLogfileGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterProcedure`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterProcedure?: (ctx: AlterProcedureContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterServer`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterServer?: (ctx: AlterServerContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTable?: (ctx: AlterTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterTablespace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTablespace?: (ctx: AlterTablespaceContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterView`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterView?: (ctx: AlterViewContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByTableOption`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByTableOption?: (ctx: AlterByTableOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddColumn?: (ctx: AlterByAddColumnContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddColumns`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddColumns?: (ctx: AlterByAddColumnsContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddIndex?: (ctx: AlterByAddIndexContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddSpecialIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddSpecialIndex?: (ctx: AlterByAddSpecialIndexContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddPrimaryKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddPrimaryKey?: (ctx: AlterByAddPrimaryKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddUniqueKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddUniqueKey?: (ctx: AlterByAddUniqueKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddForeignKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddForeignKey?: (ctx: AlterByAddForeignKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddCheckTableConstraint`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddCheckTableConstraint?: (ctx: AlterByAddCheckTableConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDropConstraintCheck`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDropConstraintCheck?: (ctx: AlterByDropConstraintCheckContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAlterCheckTableConstraint`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAlterCheckTableConstraint?: (ctx: AlterByAlterCheckTableConstraintContext) => Result;
    /**
     * Visit a parse tree produced by the `alterBySetAlgorithm`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterBySetAlgorithm?: (ctx: AlterBySetAlgorithmContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAlterColumnDefault`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAlterColumnDefault?: (ctx: AlterByAlterColumnDefaultContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAlterIndexVisibility`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAlterIndexVisibility?: (ctx: AlterByAlterIndexVisibilityContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByChangeColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByChangeColumn?: (ctx: AlterByChangeColumnContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDefaultCharset`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDefaultCharset?: (ctx: AlterByDefaultCharsetContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByConvertCharset`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByConvertCharset?: (ctx: AlterByConvertCharsetContext) => Result;
    /**
     * Visit a parse tree produced by the `alterKeys`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterKeys?: (ctx: AlterKeysContext) => Result;
    /**
     * Visit a parse tree produced by the `alterTablespaceOption`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterTablespaceOption?: (ctx: AlterTablespaceOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDropColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDropColumn?: (ctx: AlterByDropColumnContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDropIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDropIndex?: (ctx: AlterByDropIndexContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDropPrimaryKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDropPrimaryKey?: (ctx: AlterByDropPrimaryKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDropForeignKey`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDropForeignKey?: (ctx: AlterByDropForeignKeyContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByForce`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByForce?: (ctx: AlterByForceContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByLock`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByLock?: (ctx: AlterByLockContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByModifyColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByModifyColumn?: (ctx: AlterByModifyColumnContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByOrder`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByOrder?: (ctx: AlterByOrderContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByRenameColumn`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByRenameColumn?: (ctx: AlterByRenameColumnContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByRenameIndex`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByRenameIndex?: (ctx: AlterByRenameIndexContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByRename`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByRename?: (ctx: AlterByRenameContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByValidate`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByValidate?: (ctx: AlterByValidateContext) => Result;
    /**
     * Visit a parse tree produced by the `alterPartition`
     * labeled alternative in `MySqlPredictParser.alterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterPartition?: (ctx: AlterPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAddPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAddPartition?: (ctx: AlterByAddPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDropPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDropPartition?: (ctx: AlterByDropPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByDiscardPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByDiscardPartition?: (ctx: AlterByDiscardPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByImportPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByImportPartition?: (ctx: AlterByImportPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByTruncatePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByTruncatePartition?: (ctx: AlterByTruncatePartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByCoalescePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByCoalescePartition?: (ctx: AlterByCoalescePartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByReorganizePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByReorganizePartition?: (ctx: AlterByReorganizePartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByExchangePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByExchangePartition?: (ctx: AlterByExchangePartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByAnalyzePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByAnalyzePartition?: (ctx: AlterByAnalyzePartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByCheckPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByCheckPartition?: (ctx: AlterByCheckPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByOptimizePartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByOptimizePartition?: (ctx: AlterByOptimizePartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByRebuildPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByRebuildPartition?: (ctx: AlterByRebuildPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByRepairPartition`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByRepairPartition?: (ctx: AlterByRepairPartitionContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByRemovePartitioning`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByRemovePartitioning?: (ctx: AlterByRemovePartitioningContext) => Result;
    /**
     * Visit a parse tree produced by the `alterByUpgradePartitioning`
     * labeled alternative in `MySqlPredictParser.alterPartitionSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterByUpgradePartitioning?: (ctx: AlterByUpgradePartitioningContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropDatabase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropDatabase?: (ctx: DropDatabaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropEvent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropEvent?: (ctx: DropEventContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropIndex`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropIndex?: (ctx: DropIndexContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropLogfileGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropLogfileGroup?: (ctx: DropLogfileGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropProcedure`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropProcedure?: (ctx: DropProcedureContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropFunction?: (ctx: DropFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropServer`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropServer?: (ctx: DropServerContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropSpatial`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropSpatial?: (ctx: DropSpatialContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropTable?: (ctx: DropTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropTablespace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropTablespace?: (ctx: DropTablespaceContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropTrigger`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropTrigger?: (ctx: DropTriggerContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropView`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropView?: (ctx: DropViewContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropRole?: (ctx: DropRoleContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.setRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetRole?: (ctx: SetRoleContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.renameTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRenameTable?: (ctx: RenameTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.renameTableClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRenameTableClause?: (ctx: RenameTableClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.truncateTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTruncateTable?: (ctx: TruncateTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.callStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCallStatement?: (ctx: CallStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.deleteStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeleteStatement?: (ctx: DeleteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.doStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDoStatement?: (ctx: DoStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.handlerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerStatement?: (ctx: HandlerStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.insertStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInsertStatement?: (ctx: InsertStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.asRowAlias`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAsRowAlias?: (ctx: AsRowAliasContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.selectOrTableOrValues`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectOrTableOrValues?: (ctx: SelectOrTableOrValuesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.interSectStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInterSectStatement?: (ctx: InterSectStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.interSectQuery`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInterSectQuery?: (ctx: InterSectQueryContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.loadDataStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoadDataStatement?: (ctx: LoadDataStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.loadXmlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoadXmlStatement?: (ctx: LoadXmlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.parenthesizedQuery`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParenthesizedQuery?: (ctx: ParenthesizedQueryContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.replaceStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplaceStatement?: (ctx: ReplaceStatementContext) => Result;
    /**
     * Visit a parse tree produced by the `unionAndLateralSelect`
     * labeled alternative in `MySqlPredictParser.selectStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnionAndLateralSelect?: (ctx: UnionAndLateralSelectContext) => Result;
    /**
     * Visit a parse tree produced by the `selectExpression`
     * labeled alternative in `MySqlPredictParser.selectStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectExpression?: (ctx: SelectExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.setOperations`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetOperations?: (ctx: SetOperationsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.queryExpressionBody`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryExpressionBody?: (ctx: QueryExpressionBodyContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.queryItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryItem?: (ctx: QueryItemContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.queryPrimary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryPrimary?: (ctx: QueryPrimaryContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.updateStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUpdateStatement?: (ctx: UpdateStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.valuesStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValuesStatement?: (ctx: ValuesStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.parenthesizedQueryExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParenthesizedQueryExpression?: (ctx: ParenthesizedQueryExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.queryBlock`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryBlock?: (ctx: QueryBlockContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.replaceStatementValuesOrSelectOrTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReplaceStatementValuesOrSelectOrTable?: (ctx: ReplaceStatementValuesOrSelectOrTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.rowValuesList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRowValuesList?: (ctx: RowValuesListContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.setAssignmentList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetAssignmentList?: (ctx: SetAssignmentListContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.updatedElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUpdatedElement?: (ctx: UpdatedElementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.assignmentField`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAssignmentField?: (ctx: AssignmentFieldContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lockClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockClause?: (ctx: LockClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.singleDeleteStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSingleDeleteStatement?: (ctx: SingleDeleteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.multipleDeleteStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMultipleDeleteStatement?: (ctx: MultipleDeleteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.handlerOpenStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerOpenStatement?: (ctx: HandlerOpenStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.handlerReadIndexStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerReadIndexStatement?: (ctx: HandlerReadIndexStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.handlerReadStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerReadStatement?: (ctx: HandlerReadStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.handlerCloseStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerCloseStatement?: (ctx: HandlerCloseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.importTableStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitImportTableStatement?: (ctx: ImportTableStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.singleUpdateStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSingleUpdateStatement?: (ctx: SingleUpdateStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.multipleUpdateStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMultipleUpdateStatement?: (ctx: MultipleUpdateStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.orderByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrderByClause?: (ctx: OrderByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.orderByExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrderByExpression?: (ctx: OrderByExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableSources`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSources?: (ctx: TableSourcesContext) => Result;
    /**
     * Visit a parse tree produced by the `tableSourceBase`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSourceBase?: (ctx: TableSourceBaseContext) => Result;
    /**
     * Visit a parse tree produced by the `tableSourceNested`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSourceNested?: (ctx: TableSourceNestedContext) => Result;
    /**
     * Visit a parse tree produced by the `tableJson`
     * labeled alternative in `MySqlPredictParser.tableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableJson?: (ctx: TableJsonContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableSubQueryTableSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSubQueryTableSource?: (ctx: TableSubQueryTableSourceContext) => Result;
    /**
     * Visit a parse tree produced by the `atomTableItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAtomTableItem?: (ctx: AtomTableItemContext) => Result;
    /**
     * Visit a parse tree produced by the `subQueryTableItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubQueryTableItem?: (ctx: SubQueryTableItemContext) => Result;
    /**
     * Visit a parse tree produced by the `tableSourcesItem`
     * labeled alternative in `MySqlPredictParser.tableSourceItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableSourcesItem?: (ctx: TableSourcesItemContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.fullColumnNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFullColumnNames?: (ctx: FullColumnNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexHint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexHint?: (ctx: IndexHintContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexHintType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexHintType?: (ctx: IndexHintTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `innerJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInnerJoin?: (ctx: InnerJoinContext) => Result;
    /**
     * Visit a parse tree produced by the `straightJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStraightJoin?: (ctx: StraightJoinContext) => Result;
    /**
     * Visit a parse tree produced by the `outerJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOuterJoin?: (ctx: OuterJoinContext) => Result;
    /**
     * Visit a parse tree produced by the `naturalJoin`
     * labeled alternative in `MySqlPredictParser.joinPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNaturalJoin?: (ctx: NaturalJoinContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.joinSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJoinSpec?: (ctx: JoinSpecContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.queryExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryExpression?: (ctx: QueryExpressionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.querySpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQuerySpecification?: (ctx: QuerySpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.unionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnionStatement?: (ctx: UnionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lateralStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLateralStatement?: (ctx: LateralStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.jsonTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonTable?: (ctx: JsonTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.jsonColumnList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonColumnList?: (ctx: JsonColumnListContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.jsonColumn`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonColumn?: (ctx: JsonColumnContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.jsonOnEmpty`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonOnEmpty?: (ctx: JsonOnEmptyContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.jsonOnError`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonOnError?: (ctx: JsonOnErrorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.selectSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectSpec?: (ctx: SelectSpecContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.selectElements`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectElements?: (ctx: SelectElementsContext) => Result;
    /**
     * Visit a parse tree produced by the `selectExpressionElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectExpressionElement?: (ctx: SelectExpressionElementContext) => Result;
    /**
     * Visit a parse tree produced by the `selectStarElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectStarElement?: (ctx: SelectStarElementContext) => Result;
    /**
     * Visit a parse tree produced by the `selectColumnElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectColumnElement?: (ctx: SelectColumnElementContext) => Result;
    /**
     * Visit a parse tree produced by the `predictElement`
     * labeled alternative in `MySqlPredictParser.selectElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPredictElement?: (ctx: PredictElementContext) => Result;
    /**
     * Visit a parse tree produced by the `selectIntoVariables`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectIntoVariables?: (ctx: SelectIntoVariablesContext) => Result;
    /**
     * Visit a parse tree produced by the `selectIntoDumpFile`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectIntoDumpFile?: (ctx: SelectIntoDumpFileContext) => Result;
    /**
     * Visit a parse tree produced by the `selectIntoTextFile`
     * labeled alternative in `MySqlPredictParser.intoClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectIntoTextFile?: (ctx: SelectIntoTextFileContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.selectFieldsInto`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectFieldsInto?: (ctx: SelectFieldsIntoContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.selectLinesInto`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSelectLinesInto?: (ctx: SelectLinesIntoContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.fromClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFromClause?: (ctx: FromClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.groupByClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupByClause?: (ctx: GroupByClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.havingClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHavingClause?: (ctx: HavingClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.windowClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindowClause?: (ctx: WindowClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.groupByItem`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupByItem?: (ctx: GroupByItemContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.limitClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLimitClause?: (ctx: LimitClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.limitClauseAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLimitClauseAtom?: (ctx: LimitClauseAtomContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.startTransaction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStartTransaction?: (ctx: StartTransactionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.beginWork`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBeginWork?: (ctx: BeginWorkContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.commitWork`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCommitWork?: (ctx: CommitWorkContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.rollbackWork`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRollbackWork?: (ctx: RollbackWorkContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.savepointStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSavepointStatement?: (ctx: SavepointStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.rollbackStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRollbackStatement?: (ctx: RollbackStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.releaseStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReleaseStatement?: (ctx: ReleaseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lockTables`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockTables?: (ctx: LockTablesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.unlockTables`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnlockTables?: (ctx: UnlockTablesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.setAutocommitStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetAutocommitStatement?: (ctx: SetAutocommitStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.setTransactionStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetTransactionStatement?: (ctx: SetTransactionStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.transactionMode`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionMode?: (ctx: TransactionModeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lockTableElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockTableElement?: (ctx: LockTableElementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lockAction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLockAction?: (ctx: LockActionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.transactionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionOption?: (ctx: TransactionOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.transactionLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionLevel?: (ctx: TransactionLevelContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.changeMaster`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChangeMaster?: (ctx: ChangeMasterContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.changeReplicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChangeReplicationFilter?: (ctx: ChangeReplicationFilterContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.changeReplicationSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChangeReplicationSource?: (ctx: ChangeReplicationSourceContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.purgeBinaryLogs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPurgeBinaryLogs?: (ctx: PurgeBinaryLogsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.startSlaveOrReplica`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStartSlaveOrReplica?: (ctx: StartSlaveOrReplicaContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.stopSlaveOrReplica`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStopSlaveOrReplica?: (ctx: StopSlaveOrReplicaContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.startGroupReplication`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStartGroupReplication?: (ctx: StartGroupReplicationContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.stopGroupReplication`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStopGroupReplication?: (ctx: StopGroupReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `masterStringOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMasterStringOption?: (ctx: MasterStringOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `masterDecimalOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMasterDecimalOption?: (ctx: MasterDecimalOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `masterBoolOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMasterBoolOption?: (ctx: MasterBoolOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `v8AddMasterOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitV8AddMasterOption?: (ctx: V8AddMasterOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `masterUidListOption`
     * labeled alternative in `MySqlPredictParser.masterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMasterUidListOption?: (ctx: MasterUidListOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.stringMasterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringMasterOption?: (ctx: StringMasterOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.decimalMasterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDecimalMasterOption?: (ctx: DecimalMasterOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.boolMasterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBoolMasterOption?: (ctx: BoolMasterOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.v8NewMasterOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitV8NewMasterOption?: (ctx: V8NewMasterOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sourceStringOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSourceStringOption?: (ctx: SourceStringOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sourceDecimalOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSourceDecimalOption?: (ctx: SourceDecimalOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sourceBoolOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSourceBoolOption?: (ctx: SourceBoolOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sourceOtherOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSourceOtherOption?: (ctx: SourceOtherOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sourceUidListOption`
     * labeled alternative in `MySqlPredictParser.replicationSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSourceUidListOption?: (ctx: SourceUidListOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.stringSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringSourceOption?: (ctx: StringSourceOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.decimalSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDecimalSourceOption?: (ctx: DecimalSourceOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.boolSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBoolSourceOption?: (ctx: BoolSourceOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.otherSourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOtherSourceOption?: (ctx: OtherSourceOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.channelOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChannelOption?: (ctx: ChannelOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `doDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDoDbReplication?: (ctx: DoDbReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `ignoreDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIgnoreDbReplication?: (ctx: IgnoreDbReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `doTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDoTableReplication?: (ctx: DoTableReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `ignoreTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIgnoreTableReplication?: (ctx: IgnoreTableReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `wildDoTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWildDoTableReplication?: (ctx: WildDoTableReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `wildIgnoreTableReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWildIgnoreTableReplication?: (ctx: WildIgnoreTableReplicationContext) => Result;
    /**
     * Visit a parse tree produced by the `rewriteDbReplication`
     * labeled alternative in `MySqlPredictParser.replicationFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRewriteDbReplication?: (ctx: RewriteDbReplicationContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tablePair`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablePair?: (ctx: TablePairContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.threadType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitThreadType?: (ctx: ThreadTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `gtidsUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGtidsUntilOption?: (ctx: GtidsUntilOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `masterLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMasterLogUntilOption?: (ctx: MasterLogUntilOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sourceLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSourceLogUntilOption?: (ctx: SourceLogUntilOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `relayLogUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRelayLogUntilOption?: (ctx: RelayLogUntilOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `sqlGapsUntilOption`
     * labeled alternative in `MySqlPredictParser.untilOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSqlGapsUntilOption?: (ctx: SqlGapsUntilOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `userConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserConnectionOption?: (ctx: UserConnectionOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `passwordConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPasswordConnectionOption?: (ctx: PasswordConnectionOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `defaultAuthConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefaultAuthConnectionOption?: (ctx: DefaultAuthConnectionOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `pluginDirConnectionOption`
     * labeled alternative in `MySqlPredictParser.connectionOptions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPluginDirConnectionOption?: (ctx: PluginDirConnectionOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.gtuidSet`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGtuidSet?: (ctx: GtuidSetContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xaStartTransaction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXaStartTransaction?: (ctx: XaStartTransactionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xaEndTransaction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXaEndTransaction?: (ctx: XaEndTransactionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xaPrepareStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXaPrepareStatement?: (ctx: XaPrepareStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xaCommitWork`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXaCommitWork?: (ctx: XaCommitWorkContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xaRollbackWork`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXaRollbackWork?: (ctx: XaRollbackWorkContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xaRecoverWork`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXaRecoverWork?: (ctx: XaRecoverWorkContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.prepareStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrepareStatement?: (ctx: PrepareStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.executeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExecuteStatement?: (ctx: ExecuteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.deallocatePrepare`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeallocatePrepare?: (ctx: DeallocatePrepareContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.routineBody`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoutineBody?: (ctx: RoutineBodyContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.blockStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBlockStatement?: (ctx: BlockStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.caseStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCaseStatement?: (ctx: CaseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.ifStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIfStatement?: (ctx: IfStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.iterateStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIterateStatement?: (ctx: IterateStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.leaveStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLeaveStatement?: (ctx: LeaveStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.loopStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoopStatement?: (ctx: LoopStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.repeatStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRepeatStatement?: (ctx: RepeatStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.returnStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReturnStatement?: (ctx: ReturnStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.whileStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhileStatement?: (ctx: WhileStatementContext) => Result;
    /**
     * Visit a parse tree produced by the `CloseCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCloseCursor?: (ctx: CloseCursorContext) => Result;
    /**
     * Visit a parse tree produced by the `FetchCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFetchCursor?: (ctx: FetchCursorContext) => Result;
    /**
     * Visit a parse tree produced by the `OpenCursor`
     * labeled alternative in `MySqlPredictParser.cursorStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOpenCursor?: (ctx: OpenCursorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.declareVariable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeclareVariable?: (ctx: DeclareVariableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.declareCondition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeclareCondition?: (ctx: DeclareConditionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.declareCursor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeclareCursor?: (ctx: DeclareCursorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.declareHandler`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDeclareHandler?: (ctx: DeclareHandlerContext) => Result;
    /**
     * Visit a parse tree produced by the `handlerConditionCode`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerConditionCode?: (ctx: HandlerConditionCodeContext) => Result;
    /**
     * Visit a parse tree produced by the `handlerConditionState`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerConditionState?: (ctx: HandlerConditionStateContext) => Result;
    /**
     * Visit a parse tree produced by the `handlerConditionName`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerConditionName?: (ctx: HandlerConditionNameContext) => Result;
    /**
     * Visit a parse tree produced by the `handlerConditionWarning`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerConditionWarning?: (ctx: HandlerConditionWarningContext) => Result;
    /**
     * Visit a parse tree produced by the `handlerConditionNotfound`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerConditionNotfound?: (ctx: HandlerConditionNotfoundContext) => Result;
    /**
     * Visit a parse tree produced by the `handlerConditionException`
     * labeled alternative in `MySqlPredictParser.handlerConditionValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHandlerConditionException?: (ctx: HandlerConditionExceptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.procedureSqlStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProcedureSqlStatement?: (ctx: ProcedureSqlStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.caseAlternative`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCaseAlternative?: (ctx: CaseAlternativeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.elifAlternative`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitElifAlternative?: (ctx: ElifAlternativeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterUser`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterUser?: (ctx: AlterUserContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createUser`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateUser?: (ctx: CreateUserContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropUser`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropUser?: (ctx: DropUserContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.grantStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGrantStatement?: (ctx: GrantStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.roleOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRoleOption?: (ctx: RoleOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.grantProxy`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGrantProxy?: (ctx: GrantProxyContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterResourceGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterResourceGroup?: (ctx: AlterResourceGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createResourceGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateResourceGroup?: (ctx: CreateResourceGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dropResourceGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDropResourceGroup?: (ctx: DropResourceGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.setResourceGroup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetResourceGroup?: (ctx: SetResourceGroupContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.resourceGroupVcpuSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResourceGroupVcpuSpec?: (ctx: ResourceGroupVcpuSpecContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.renameUser`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRenameUser?: (ctx: RenameUserContext) => Result;
    /**
     * Visit a parse tree produced by the `detailRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDetailRevoke?: (ctx: DetailRevokeContext) => Result;
    /**
     * Visit a parse tree produced by the `shortRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortRevoke?: (ctx: ShortRevokeContext) => Result;
    /**
     * Visit a parse tree produced by the `proxyAndRoleRevoke`
     * labeled alternative in `MySqlPredictParser.revokeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProxyAndRoleRevoke?: (ctx: ProxyAndRoleRevokeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.ignoreUnknownUser`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIgnoreUnknownUser?: (ctx: IgnoreUnknownUserContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.privilegeObjectType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilegeObjectType?: (ctx: PrivilegeObjectTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `v57`
     * labeled alternative in `MySqlPredictParser.setPasswordStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitV57?: (ctx: V57Context) => Result;
    /**
     * Visit a parse tree produced by the `v80`
     * labeled alternative in `MySqlPredictParser.setPasswordStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitV80?: (ctx: V80Context) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userSpecification`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserSpecification?: (ctx: UserSpecificationContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.alterUserAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAlterUserAuthOption?: (ctx: AlterUserAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createUserAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateUserAuthOption?: (ctx: CreateUserAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createUserInitialAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateUserInitialAuthOption?: (ctx: CreateUserInitialAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `hashAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHashAuthOption?: (ctx: HashAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `randomAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRandomAuthOption?: (ctx: RandomAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `stringAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringAuthOption?: (ctx: StringAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `moduleAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitModuleAuthOption?: (ctx: ModuleAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `simpleAuthOption`
     * labeled alternative in `MySqlPredictParser.userAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleAuthOption?: (ctx: SimpleAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.authOptionClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAuthOptionClause?: (ctx: AuthOptionClauseContext) => Result;
    /**
     * Visit a parse tree produced by the `module`
     * labeled alternative in `MySqlPredictParser.authenticationRule`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitModule?: (ctx: ModuleContext) => Result;
    /**
     * Visit a parse tree produced by the `passwordModuleOption`
     * labeled alternative in `MySqlPredictParser.authenticationRule`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPasswordModuleOption?: (ctx: PasswordModuleOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tlsOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTlsOption?: (ctx: TlsOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userResourceOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserResourceOption?: (ctx: UserResourceOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userPasswordOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserPasswordOption?: (ctx: UserPasswordOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userLockOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserLockOption?: (ctx: UserLockOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.factorAuthOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFactorAuthOption?: (ctx: FactorAuthOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.registrationOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRegistrationOption?: (ctx: RegistrationOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.factor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFactor?: (ctx: FactorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.privelegeClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivelegeClause?: (ctx: PrivelegeClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.privilege`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilege?: (ctx: PrivilegeContext) => Result;
    /**
     * Visit a parse tree produced by the `currentSchemaPriviLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCurrentSchemaPriviLevel?: (ctx: CurrentSchemaPriviLevelContext) => Result;
    /**
     * Visit a parse tree produced by the `globalPrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGlobalPrivLevel?: (ctx: GlobalPrivLevelContext) => Result;
    /**
     * Visit a parse tree produced by the `definiteSchemaPrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefiniteSchemaPrivLevel?: (ctx: DefiniteSchemaPrivLevelContext) => Result;
    /**
     * Visit a parse tree produced by the `definiteFullTablePrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefiniteFullTablePrivLevel?: (ctx: DefiniteFullTablePrivLevelContext) => Result;
    /**
     * Visit a parse tree produced by the `definiteFullTablePrivLevel2`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefiniteFullTablePrivLevel2?: (ctx: DefiniteFullTablePrivLevel2Context) => Result;
    /**
     * Visit a parse tree produced by the `definiteTablePrivLevel`
     * labeled alternative in `MySqlPredictParser.privilegeLevel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefiniteTablePrivLevel?: (ctx: DefiniteTablePrivLevelContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.renameUserClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRenameUserClause?: (ctx: RenameUserClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.analyzeTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAnalyzeTable?: (ctx: AnalyzeTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.checkTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCheckTable?: (ctx: CheckTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.checksumTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChecksumTable?: (ctx: ChecksumTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.optimizeTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOptimizeTable?: (ctx: OptimizeTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.repairTable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRepairTable?: (ctx: RepairTableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableActionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableActionOption?: (ctx: TableActionOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.checkTableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCheckTableOption?: (ctx: CheckTableOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.createFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCreateFunction?: (ctx: CreateFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.installComponent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInstallComponent?: (ctx: InstallComponentContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.variableExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVariableExpr?: (ctx: VariableExprContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.uninstallComponent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUninstallComponent?: (ctx: UninstallComponentContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.installPlugin`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInstallPlugin?: (ctx: InstallPluginContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.uninstallPlugin`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUninstallPlugin?: (ctx: UninstallPluginContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.cloneStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCloneStatement?: (ctx: CloneStatementContext) => Result;
    /**
     * Visit a parse tree produced by the `setVariable`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetVariable?: (ctx: SetVariableContext) => Result;
    /**
     * Visit a parse tree produced by the `setCharset`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetCharset?: (ctx: SetCharsetContext) => Result;
    /**
     * Visit a parse tree produced by the `setNames`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetNames?: (ctx: SetNamesContext) => Result;
    /**
     * Visit a parse tree produced by the `setPassword`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetPassword?: (ctx: SetPasswordContext) => Result;
    /**
     * Visit a parse tree produced by the `setTransaction`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetTransaction?: (ctx: SetTransactionContext) => Result;
    /**
     * Visit a parse tree produced by the `setAutocommit`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetAutocommit?: (ctx: SetAutocommitContext) => Result;
    /**
     * Visit a parse tree produced by the `setNewValueInsideTrigger`
     * labeled alternative in `MySqlPredictParser.setStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSetNewValueInsideTrigger?: (ctx: SetNewValueInsideTriggerContext) => Result;
    /**
     * Visit a parse tree produced by the `showMasterLogs`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowMasterLogs?: (ctx: ShowMasterLogsContext) => Result;
    /**
     * Visit a parse tree produced by the `showLogEvents`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowLogEvents?: (ctx: ShowLogEventsContext) => Result;
    /**
     * Visit a parse tree produced by the `showObjectFilter`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowObjectFilter?: (ctx: ShowObjectFilterContext) => Result;
    /**
     * Visit a parse tree produced by the `showColumns`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowColumns?: (ctx: ShowColumnsContext) => Result;
    /**
     * Visit a parse tree produced by the `showCreateDb`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCreateDb?: (ctx: ShowCreateDbContext) => Result;
    /**
     * Visit a parse tree produced by the `showCreateFullIdObject`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCreateFullIdObject?: (ctx: ShowCreateFullIdObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `showCreateFunction`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCreateFunction?: (ctx: ShowCreateFunctionContext) => Result;
    /**
     * Visit a parse tree produced by the `showCreateView`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCreateView?: (ctx: ShowCreateViewContext) => Result;
    /**
     * Visit a parse tree produced by the `showCreateTable`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCreateTable?: (ctx: ShowCreateTableContext) => Result;
    /**
     * Visit a parse tree produced by the `showCreateUser`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCreateUser?: (ctx: ShowCreateUserContext) => Result;
    /**
     * Visit a parse tree produced by the `showEngine`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowEngine?: (ctx: ShowEngineContext) => Result;
    /**
     * Visit a parse tree produced by the `showGlobalInfo`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowGlobalInfo?: (ctx: ShowGlobalInfoContext) => Result;
    /**
     * Visit a parse tree produced by the `showErrors`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowErrors?: (ctx: ShowErrorsContext) => Result;
    /**
     * Visit a parse tree produced by the `showCountErrors`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCountErrors?: (ctx: ShowCountErrorsContext) => Result;
    /**
     * Visit a parse tree produced by the `showSchemaFilter`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowSchemaFilter?: (ctx: ShowSchemaFilterContext) => Result;
    /**
     * Visit a parse tree produced by the `showPercedureCode`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowPercedureCode?: (ctx: ShowPercedureCodeContext) => Result;
    /**
     * Visit a parse tree produced by the `showFunctionCode`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowFunctionCode?: (ctx: ShowFunctionCodeContext) => Result;
    /**
     * Visit a parse tree produced by the `showGrants`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowGrants?: (ctx: ShowGrantsContext) => Result;
    /**
     * Visit a parse tree produced by the `showIndexes`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowIndexes?: (ctx: ShowIndexesContext) => Result;
    /**
     * Visit a parse tree produced by the `showOpenTables`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowOpenTables?: (ctx: ShowOpenTablesContext) => Result;
    /**
     * Visit a parse tree produced by the `showProfile`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowProfile?: (ctx: ShowProfileContext) => Result;
    /**
     * Visit a parse tree produced by the `showSlaveStatus`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowSlaveStatus?: (ctx: ShowSlaveStatusContext) => Result;
    /**
     * Visit a parse tree produced by the `showReplicas`
     * labeled alternative in `MySqlPredictParser.showStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowReplicas?: (ctx: ShowReplicasContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.variableClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVariableClause?: (ctx: VariableClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.showCommonEntity`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowCommonEntity?: (ctx: ShowCommonEntityContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.showFilter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowFilter?: (ctx: ShowFilterContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.showGlobalInfoClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowGlobalInfoClause?: (ctx: ShowGlobalInfoClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.showSchemaEntity`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowSchemaEntity?: (ctx: ShowSchemaEntityContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.showProfileType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShowProfileType?: (ctx: ShowProfileTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.binlogStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBinlogStatement?: (ctx: BinlogStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.cacheIndexStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCacheIndexStatement?: (ctx: CacheIndexStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.flushStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFlushStatement?: (ctx: FlushStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.killStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKillStatement?: (ctx: KillStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.loadIndexIntoCache`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoadIndexIntoCache?: (ctx: LoadIndexIntoCacheContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.resetStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResetStatement?: (ctx: ResetStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.resetOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResetOption?: (ctx: ResetOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.resetPersist`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResetPersist?: (ctx: ResetPersistContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.resetAllChannel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResetAllChannel?: (ctx: ResetAllChannelContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.reStartStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReStartStatement?: (ctx: ReStartStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.shutdownStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShutdownStatement?: (ctx: ShutdownStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableIndex`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableIndex?: (ctx: TableIndexContext) => Result;
    /**
     * Visit a parse tree produced by the `simpleFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleFlushOption?: (ctx: SimpleFlushOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `channelFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChannelFlushOption?: (ctx: ChannelFlushOptionContext) => Result;
    /**
     * Visit a parse tree produced by the `tableFlushOption`
     * labeled alternative in `MySqlPredictParser.flushOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableFlushOption?: (ctx: TableFlushOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.flushTableOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFlushTableOption?: (ctx: FlushTableOptionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.loadedTableIndexes`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoadedTableIndexes?: (ctx: LoadedTableIndexesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.simpleDescribeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleDescribeStatement?: (ctx: SimpleDescribeStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.fullDescribeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFullDescribeStatement?: (ctx: FullDescribeStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.analyzeDescribeStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAnalyzeDescribeStatement?: (ctx: AnalyzeDescribeStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.helpStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHelpStatement?: (ctx: HelpStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.useStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUseStatement?: (ctx: UseStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.signalStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSignalStatement?: (ctx: SignalStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.resignalStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitResignalStatement?: (ctx: ResignalStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.signalConditionInformation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSignalConditionInformation?: (ctx: SignalConditionInformationContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.withStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithStatement?: (ctx: WithStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableStatement?: (ctx: TableStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.diagnosticsStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDiagnosticsStatement?: (ctx: DiagnosticsStatementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.diagnosticsConditionInformationName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDiagnosticsConditionInformationName?: (ctx: DiagnosticsConditionInformationNameContext) => Result;
    /**
     * Visit a parse tree produced by the `describeStatements`
     * labeled alternative in `MySqlPredictParser.describeObjectClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDescribeStatements?: (ctx: DescribeStatementsContext) => Result;
    /**
     * Visit a parse tree produced by the `describeConnection`
     * labeled alternative in `MySqlPredictParser.describeObjectClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDescribeConnection?: (ctx: DescribeConnectionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.databaseNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDatabaseNameCreate?: (ctx: DatabaseNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.databaseName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDatabaseName?: (ctx: DatabaseNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.functionNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionNameCreate?: (ctx: FunctionNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.functionName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionName?: (ctx: FunctionNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.viewNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewNameCreate?: (ctx: ViewNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.viewName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitViewName?: (ctx: ViewNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexNameCreate?: (ctx: IndexNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexNames?: (ctx: IndexNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexName?: (ctx: IndexNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.groupNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupNameCreate?: (ctx: GroupNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.groupName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupName?: (ctx: GroupNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableNameCreate?: (ctx: TableNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableNames?: (ctx: TableNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tableName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTableName?: (ctx: TableNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userOrRoleNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserOrRoleNames?: (ctx: UserOrRoleNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userOrRoleName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserOrRoleName?: (ctx: UserOrRoleNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.columnNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameCreate?: (ctx: ColumnNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.columnNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNames?: (ctx: ColumnNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.columnName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnName?: (ctx: ColumnNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dateVariable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDateVariable?: (ctx: DateVariableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tablespaceNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablespaceNameCreate?: (ctx: TablespaceNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.tablespaceName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTablespaceName?: (ctx: TablespaceNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionNameCreate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionNameCreate?: (ctx: PartitionNameCreateContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionNames?: (ctx: PartitionNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionName?: (ctx: PartitionNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexColumnName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexColumnName?: (ctx: IndexColumnNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userHostPort`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserHostPort?: (ctx: UserHostPortContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userAtHost`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserAtHost?: (ctx: UserAtHostContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.simpleUserName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleUserName?: (ctx: SimpleUserNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.hostName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHostName?: (ctx: HostNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserName?: (ctx: UserNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.mysqlVariable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMysqlVariable?: (ctx: MysqlVariableContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.charsetName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCharsetName?: (ctx: CharsetNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.collationName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCollationName?: (ctx: CollationNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.engineName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEngineName?: (ctx: EngineNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.engineNameBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEngineNameBase?: (ctx: EngineNameBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.uuidSet`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUuidSet?: (ctx: UuidSetContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xid`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXid?: (ctx: XidContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.xuidStringId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXuidStringId?: (ctx: XuidStringIdContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.fullId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFullId?: (ctx: FullIdContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.uidList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUidList?: (ctx: UidListContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.uid`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUid?: (ctx: UidContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.simpleId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleId?: (ctx: SimpleIdContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dottedId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDottedId?: (ctx: DottedIdContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.decimalLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDecimalLiteral?: (ctx: DecimalLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.fileSizeLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFileSizeLiteral?: (ctx: FileSizeLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.stringLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringLiteral?: (ctx: StringLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.booleanLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBooleanLiteral?: (ctx: BooleanLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.hexadecimalLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHexadecimalLiteral?: (ctx: HexadecimalLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.nullNotnull`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNullNotnull?: (ctx: NullNotnullContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.constant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstant?: (ctx: ConstantContext) => Result;
    /**
     * Visit a parse tree produced by the `stringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringDataType?: (ctx: StringDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `nationalVaryingStringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNationalVaryingStringDataType?: (ctx: NationalVaryingStringDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `nationalStringDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNationalStringDataType?: (ctx: NationalStringDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `dimensionDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDimensionDataType?: (ctx: DimensionDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `simpleDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleDataType?: (ctx: SimpleDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `collectionDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCollectionDataType?: (ctx: CollectionDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `spatialDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSpatialDataType?: (ctx: SpatialDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `longVarcharDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLongVarcharDataType?: (ctx: LongVarcharDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `longVarbinaryDataType`
     * labeled alternative in `MySqlPredictParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLongVarbinaryDataType?: (ctx: LongVarbinaryDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.collectionOptions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCollectionOptions?: (ctx: CollectionOptionsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.convertedDataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConvertedDataType?: (ctx: ConvertedDataTypeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lengthOneDimension`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLengthOneDimension?: (ctx: LengthOneDimensionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lengthTwoDimension`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLengthTwoDimension?: (ctx: LengthTwoDimensionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.lengthTwoOptionalDimension`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLengthTwoOptionalDimension?: (ctx: LengthTwoOptionalDimensionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.indexColumnNames`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexColumnNames?: (ctx: IndexColumnNamesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.expressions`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressions?: (ctx: ExpressionsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.valuesOrValueList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValuesOrValueList?: (ctx: ValuesOrValueListContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.expressionsWithDefaults`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionsWithDefaults?: (ctx: ExpressionsWithDefaultsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.expressionOrDefault`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionOrDefault?: (ctx: ExpressionOrDefaultContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.constants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstants?: (ctx: ConstantsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.simpleStrings`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleStrings?: (ctx: SimpleStringsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.userVariables`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUserVariables?: (ctx: UserVariablesContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.defaultValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefaultValue?: (ctx: DefaultValueContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.currentTimestamp`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCurrentTimestamp?: (ctx: CurrentTimestampContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.ifExists`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIfExists?: (ctx: IfExistsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.ifNotExists`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIfNotExists?: (ctx: IfNotExistsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.orReplace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOrReplace?: (ctx: OrReplaceContext) => Result;
    /**
     * Visit a parse tree produced by the `specificFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSpecificFunctionCall?: (ctx: SpecificFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `aggregateFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAggregateFunctionCall?: (ctx: AggregateFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `nonAggregateFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNonAggregateFunctionCall?: (ctx: NonAggregateFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `scalarFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitScalarFunctionCall?: (ctx: ScalarFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `udfFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUdfFunctionCall?: (ctx: UdfFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `passwordFunctionCall`
     * labeled alternative in `MySqlPredictParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPasswordFunctionCall?: (ctx: PasswordFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.castExpression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCastExpression?: (ctx: CastExpressionContext) => Result;
    /**
     * Visit a parse tree produced by the `simpleFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSimpleFunctionCall?: (ctx: SimpleFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `currentUser`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCurrentUser?: (ctx: CurrentUserContext) => Result;
    /**
     * Visit a parse tree produced by the `dataTypeFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataTypeFunctionCall?: (ctx: DataTypeFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `valuesFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValuesFunctionCall?: (ctx: ValuesFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `caseFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCaseFunctionCall?: (ctx: CaseFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `caseExpressionFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCaseExpressionFunctionCall?: (ctx: CaseExpressionFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `charFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCharFunctionCall?: (ctx: CharFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `positionFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPositionFunctionCall?: (ctx: PositionFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `substrFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubstrFunctionCall?: (ctx: SubstrFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `trimFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTrimFunctionCall?: (ctx: TrimFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `weightFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWeightFunctionCall?: (ctx: WeightFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `extractFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExtractFunctionCall?: (ctx: ExtractFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `getFormatFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGetFormatFunctionCall?: (ctx: GetFormatFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by the `jsonValueFunctionCall`
     * labeled alternative in `MySqlPredictParser.specificFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonValueFunctionCall?: (ctx: JsonValueFunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.caseFuncAlternative`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCaseFuncAlternative?: (ctx: CaseFuncAlternativeContext) => Result;
    /**
     * Visit a parse tree produced by the `levelWeightList`
     * labeled alternative in `MySqlPredictParser.levelsInWeightString`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLevelWeightList?: (ctx: LevelWeightListContext) => Result;
    /**
     * Visit a parse tree produced by the `levelWeightRange`
     * labeled alternative in `MySqlPredictParser.levelsInWeightString`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLevelWeightRange?: (ctx: LevelWeightRangeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.levelInWeightListElement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLevelInWeightListElement?: (ctx: LevelInWeightListElementContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.aggregateWindowedFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAggregateWindowedFunction?: (ctx: AggregateWindowedFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.nonAggregateWindowedFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNonAggregateWindowedFunction?: (ctx: NonAggregateWindowedFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.overClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOverClause?: (ctx: OverClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.windowSpec`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindowSpec?: (ctx: WindowSpecContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.windowName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWindowName?: (ctx: WindowNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.frameClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFrameClause?: (ctx: FrameClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.frameUnits`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFrameUnits?: (ctx: FrameUnitsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.frameExtent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFrameExtent?: (ctx: FrameExtentContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.frameBetween`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFrameBetween?: (ctx: FrameBetweenContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.frameRange`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFrameRange?: (ctx: FrameRangeContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.partitionClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPartitionClause?: (ctx: PartitionClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.scalarFunctionName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitScalarFunctionName?: (ctx: ScalarFunctionNameContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.passwordFunctionClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPasswordFunctionClause?: (ctx: PasswordFunctionClauseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.functionArgs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionArgs?: (ctx: FunctionArgsContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.functionArg`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionArg?: (ctx: FunctionArgContext) => Result;
    /**
     * Visit a parse tree produced by the `isExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIsExpression?: (ctx: IsExpressionContext) => Result;
    /**
     * Visit a parse tree produced by the `notExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNotExpression?: (ctx: NotExpressionContext) => Result;
    /**
     * Visit a parse tree produced by the `logicalExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalExpression?: (ctx: LogicalExpressionContext) => Result;
    /**
     * Visit a parse tree produced by the `predicateExpression`
     * labeled alternative in `MySqlPredictParser.expression`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPredicateExpression?: (ctx: PredicateExpressionContext) => Result;
    /**
     * Visit a parse tree produced by the `soundsLikePredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSoundsLikePredicate?: (ctx: SoundsLikePredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `expressionAtomPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpressionAtomPredicate?: (ctx: ExpressionAtomPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `jsonMemberOfPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonMemberOfPredicate?: (ctx: JsonMemberOfPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `binaryComparisonPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBinaryComparisonPredicate?: (ctx: BinaryComparisonPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `inPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInPredicate?: (ctx: InPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `betweenPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBetweenPredicate?: (ctx: BetweenPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `isNullPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIsNullPredicate?: (ctx: IsNullPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `likePredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLikePredicate?: (ctx: LikePredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `regexpPredicate`
     * labeled alternative in `MySqlPredictParser.predicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRegexpPredicate?: (ctx: RegexpPredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `unaryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnaryExpressionAtom?: (ctx: UnaryExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `collateExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCollateExpressionAtom?: (ctx: CollateExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `columnNameExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitColumnNameExpressionAtom?: (ctx: ColumnNameExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `variableAssignExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVariableAssignExpressionAtom?: (ctx: VariableAssignExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `mysqlVariableExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMysqlVariableExpressionAtom?: (ctx: MysqlVariableExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `nestedExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNestedExpressionAtom?: (ctx: NestedExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `nestedRowExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNestedRowExpressionAtom?: (ctx: NestedRowExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `mathExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMathExpressionAtom?: (ctx: MathExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `existsExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExistsExpressionAtom?: (ctx: ExistsExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `intervalExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalExpressionAtom?: (ctx: IntervalExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `jsonExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonExpressionAtom?: (ctx: JsonExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `subqueryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSubqueryExpressionAtom?: (ctx: SubqueryExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `constantExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConstantExpressionAtom?: (ctx: ConstantExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `functionCallExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionCallExpressionAtom?: (ctx: FunctionCallExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `binaryExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBinaryExpressionAtom?: (ctx: BinaryExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by the `bitExpressionAtom`
     * labeled alternative in `MySqlPredictParser.expressionAtom`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBitExpressionAtom?: (ctx: BitExpressionAtomContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.unaryOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnaryOperator?: (ctx: UnaryOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.comparisonOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitComparisonOperator?: (ctx: ComparisonOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.comparisonBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitComparisonBase?: (ctx: ComparisonBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.logicalOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalOperator?: (ctx: LogicalOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.bitOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBitOperator?: (ctx: BitOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.mathOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMathOperator?: (ctx: MathOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.jsonOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitJsonOperator?: (ctx: JsonOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.charsetNameBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCharsetNameBase?: (ctx: CharsetNameBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.transactionLevelBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionLevelBase?: (ctx: TransactionLevelBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.privilegesBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPrivilegesBase?: (ctx: PrivilegesBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.intervalTypeBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntervalTypeBase?: (ctx: IntervalTypeBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.dataTypeBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataTypeBase?: (ctx: DataTypeBaseContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.keywordsCanBeId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKeywordsCanBeId?: (ctx: KeywordsCanBeIdContext) => Result;
    /**
     * Visit a parse tree produced by `MySqlPredictParser.functionNameBase`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionNameBase?: (ctx: FunctionNameBaseContext) => Result;
}

