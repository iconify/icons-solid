import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ye739bb0f.css';
import '../../css/n/npdzfjwvo.css';
import '../../css/p/pntyrac0w.css';
import '../../css/k/k09g44bnx.css';
import '../../css/d/do4h6t6xy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ye739bb0f"/><path class="npdzfjwvo"/><path class="pntyrac0w"/><path class="k09g44bnx"/><path class="do4h6t6xy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:tornado"} {...others} />);
}

export default Component;
