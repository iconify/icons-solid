import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kskb5ibvz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kskb5ibvz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rstudio-ide-logo"} {...others} />);
}

export default Component;
