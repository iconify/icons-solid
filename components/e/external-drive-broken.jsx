import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8hesjddf.css';
import '../../css/q/qm7f-p98a.css';
import '../../css/t/to3961b5m.css';
import '../../css/e/e4962886i.css';
import '../../css/z/zo7u7zb8f.css';
import '../../css/j/jl8u-t8io.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u8hesjddf"/><path class="qm7f-p98a"/><path class="to3961b5m"/><path class="e4962886i"/><path class="zo7u7zb8f"/><path class="jl8u-t8io"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:external-drive-broken"} {...others} />);
}

export default Component;
