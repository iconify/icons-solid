import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k2teu42yf.css';
import '../../css/z/zerf2wbsl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k2teu42yf"/><path class="zerf2wbsl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:plus-circle-contrast"} {...others} />);
}

export default Component;
