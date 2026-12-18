import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2ye5ul8a.css';
import '../../css/a/ac9xkrbof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v2ye5ul8a"/><path class="ac9xkrbof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:watchlist-check"} {...others} />);
}

export default Component;
