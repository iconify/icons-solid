import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ofcmxfb7o.css';
import '../../css/x/x8f2gghbk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ofcmxfb7o"/><path clip-rule="evenodd" class="x8f2gghbk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:fire-duo-solid"} {...others} />);
}

export default Component;
