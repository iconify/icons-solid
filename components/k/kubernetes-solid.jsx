import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bzl0z6oct.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bzl0z6oct"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:kubernetes-solid"} {...others} />);
}

export default Component;
