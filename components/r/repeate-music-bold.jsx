import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqp5zskzw.css';
import '../../css/p/pj57nkbqu.css';
import '../../css/h/hayjoji8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gqp5zskzw"/><path class="pj57nkbqu"/><path class="hayjoji8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-music-bold"} {...others} />);
}

export default Component;
