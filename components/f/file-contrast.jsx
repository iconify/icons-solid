import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vnv13ie2e.css';
import '../../css/y/yw4k30waf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vnv13ie2e"/><path class="yw4k30waf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-contrast"} {...others} />);
}

export default Component;
