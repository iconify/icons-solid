import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vz8dt9ybv.css';
import '../../css/l/lf2qgm4qt.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="vz8dt9ybv"/><path class="lf2qgm4qt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:screenmeet-light"} {...others} />);
}

export default Component;
