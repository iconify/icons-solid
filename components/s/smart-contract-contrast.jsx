import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o8lji-b6x.css';
import '../../css/c/ce_xqmfrz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o8lji-b6x"/><path class="ce_xqmfrz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:smart-contract-contrast"} {...others} />);
}

export default Component;
