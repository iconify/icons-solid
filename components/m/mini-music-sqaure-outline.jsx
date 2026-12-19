import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r7qwa7byh.css';
import '../../css/e/ewhbrbcsw.css';
import '../../css/f/f0qkbqbup.css';
import '../../css/g/g2sx8vqaf.css';
import '../../css/a/adad2wbrb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r7qwa7byh"/><path class="ewhbrbcsw"/><path class="f0qkbqbup"/><path class="g2sx8vqaf"/><path class="adad2wbrb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mini-music-sqaure-outline"} {...others} />);
}

export default Component;
