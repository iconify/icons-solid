import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gmgdzmbib.css';
import '../../css/a/ajkk6cw5u.css';
import '../../css/u/us7xg0tww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gmgdzmbib"/><path class="ajkk6cw5u"/><path class="us7xg0tww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-2-outline"} {...others} />);
}

export default Component;
