import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/es-mvugez.css';
import '../../css/c/c_rwv6oiv.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="es-mvugez"/><path class="c_rwv6oiv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:atlassian-statuspage"} {...others} />);
}

export default Component;
