import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ec9atxbpe.css';
import '../../css/z/z-zkoeuam.css';
import '../../css/u/u10os4xvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ec9atxbpe"/><path class="z-zkoeuam"/><path class="u10os4xvk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-add-outline"} {...others} />);
}

export default Component;
