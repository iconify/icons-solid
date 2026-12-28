import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qc8s2rbsd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qc8s2rbsd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:stairs-arrow-up-right"} {...others} />);
}

export default Component;
