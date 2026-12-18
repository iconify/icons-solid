import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h8co0ob8x.css';
import '../../css/z/z68giqbff.css';
import '../../css/q/qsuchst2z.css';
import '../../css/h/h1woqxkev.css';
import '../../css/i/im63zkbtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h8co0ob8x"/><path class="z68giqbff"/><path class="qsuchst2z"/><path class="h1woqxkev"/><path class="im63zkbtw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:satellite"} {...others} />);
}

export default Component;
