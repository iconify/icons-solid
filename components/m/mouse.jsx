import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iup9trbmr.css';
import '../../css/v/vv6z0bc8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iup9trbmr"/><rect class="vv6z0bc8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:mouse"} {...others} />);
}

export default Component;
