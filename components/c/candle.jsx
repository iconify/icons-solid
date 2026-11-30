import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/qk1zf1yhj.css';
import '../../css/o/o-q5qgbqu.css';
import '../../css/o/ozgcpuvhi.css';
import '../../css/t/t33gsqjzx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG55GibR4z" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qk1zf1yhj"/></mask></defs><g mask="url(#SVG55GibR4z)"><path class="o-q5qgbqu"/></g><path class="ozgcpuvhi"/><path class="t33gsqjzx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:candle"} {...others} />);
}

export default Component;
