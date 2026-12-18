import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i2x13e2kj.css';
import '../../css/t/tnvs-wbxb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i2x13e2kj"/><path class="tnvs-wbxb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:globe-duo-stroke"} {...others} />);
}

export default Component;
