import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mtmwj7x7k.css';
import '../../css/h/hd0ftfxkw.css';
import '../../css/a/af2wjebts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mtmwj7x7k"/><path class="hd0ftfxkw"/><path class="af2wjebts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:align-horizontal-justify-center"} {...others} />);
}

export default Component;
