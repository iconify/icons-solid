import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/l/laifmypui.css';
import '../../css/h/hrgfq43pm.css';
import '../../css/r/rnw71bytw.css';
import '../../css/h/hesib5wnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="laifmypui"/><path class="hrgfq43pm"/><path class="rnw71bytw"/><path class="hesib5wnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bar-horizontal"} {...others} />);
}

export default Component;
