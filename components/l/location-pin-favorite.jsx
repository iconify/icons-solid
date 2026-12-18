import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/s/s7oe7mbzp.css';
import '../../css/b/b5mr0ccnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="s7oe7mbzp"/><path class="b5mr0ccnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:location-pin-favorite"} {...others} />);
}

export default Component;
