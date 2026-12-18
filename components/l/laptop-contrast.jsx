import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a5fbxdbxs.css';
import '../../css/e/ey3mx9jwa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a5fbxdbxs"/><path class="ey3mx9jwa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:laptop-contrast"} {...others} />);
}

export default Component;
