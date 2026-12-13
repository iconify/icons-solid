import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o-4pcq2cm.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="o-4pcq2cm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:jfrog-ml-light"} {...others} />);
}

export default Component;
