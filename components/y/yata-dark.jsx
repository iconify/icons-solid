import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/laanjer_j.css';
import '../../css/z/z_elfabki.css';
import '../../css/y/y88dd2h5d.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="laanjer_j"/><path class="z_elfabki"/><path class="y88dd2h5d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:yata-dark"} {...others} />);
}

export default Component;
