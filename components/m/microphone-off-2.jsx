import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xs0gxybsi.css';
import '../../css/x/x3715mbfr.css';
import '../../css/c/cu9zrmbzi.css';
import '../../css/d/dc_3j87-t.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xs0gxybsi"/><path class="x3715mbfr"/><path class="cu9zrmbzi"/><path class="dc_3j87-t"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:microphone-off-2"} {...others} />);
}

export default Component;
