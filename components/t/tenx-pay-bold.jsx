import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kr5cu0fqb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kr5cu0fqb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tenx-pay-bold"} {...others} />);
}

export default Component;
