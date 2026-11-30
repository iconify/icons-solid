import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/g/gybm8laet.css';
import '../../css/b/bkt4fnbwr.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/c/c7ekmg1dr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k6c3mtgma"/><path class="gybm8laet"/><path class="bkt4fnbwr"/><path class="sxs-rfblv"/><path class="c7ekmg1dr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:timer-off"} {...others} />);
}

export default Component;
