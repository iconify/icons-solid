import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gqr8eu--u.css';
import '../../css/e/eongcacdl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gqr8eu--u"/><path clip-rule="evenodd" class="eongcacdl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sun-duo-solid"} {...others} />);
}

export default Component;
