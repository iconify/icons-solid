import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5t4u-boh.css';
import '../../css/e/eb1vgebrr.css';
import '../../css/y/y0btbbciq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k5t4u-boh"/><path class="eb1vgebrr"/><path class="y0btbbciq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clipboard-export"} {...others} />);
}

export default Component;
