import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ovhv34icn.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ovhv34icn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:laptop-solid"} {...others} />);
}

export default Component;
