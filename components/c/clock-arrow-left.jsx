import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kluqwjbel.css';
import '../../css/w/ww21lfsnw.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/k/kt9pv4gud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kluqwjbel"/><path class="ww21lfsnw"/><path class="g5fcbqbnu"/><path class="kt9pv4gud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clock-arrow-left"} {...others} />);
}

export default Component;
