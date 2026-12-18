import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ygmnmoa4h.css';
import '../../css/y/yd599nb-t.css';
import '../../css/o/ord2vj3bo.css';
import '../../css/v/v9qh-sb-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ygmnmoa4h"/><path class="yd599nb-t"/><path class="ord2vj3bo"/><path class="v9qh-sb-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:haze"} {...others} />);
}

export default Component;
