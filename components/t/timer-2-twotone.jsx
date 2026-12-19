import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/togecyd6e.css';
import '../../css/w/wu38ahk4p.css';
import '../../css/c/c8dx89btv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="togecyd6e"/><path class="wu38ahk4p"/><path class="c8dx89btv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-2-twotone"} {...others} />);
}

export default Component;
