import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r3bf96bwz.css';
import '../../css/k/kziphybno.css';
import '../../css/n/nc6sz0b6b.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="r3bf96bwz"/><path class="kziphybno"/><path class="nc6sz0b6b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:gluetun-light"} {...others} />);
}

export default Component;
