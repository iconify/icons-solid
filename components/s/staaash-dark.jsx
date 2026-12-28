import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gb3o92tnk.css';
import '../../css/q/q6tku1hla.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="gb3o92tnk"/><path class="q6tku1hla"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:staaash-dark"} {...others} />);
}

export default Component;
