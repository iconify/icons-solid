import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gd9sr8bmp.css';
import '../../css/z/za1yt_bxk.css';
import '../../css/o/o9ijvmp1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gd9sr8bmp"/><path class="za1yt_bxk"/><rect class="o9ijvmp1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hot-air-balloon"} {...others} />);
}

export default Component;
