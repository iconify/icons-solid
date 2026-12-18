import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixaujwbfs.css';
import '../../css/y/ywwv3_qfs.css';
import '../../css/a/ac9xkrbof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ixaujwbfs"/><path class="ywwv3_qfs"/><path class="ac9xkrbof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:watchlist-add"} {...others} />);
}

export default Component;
