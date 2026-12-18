import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eg80qenbc.css';
import '../../css/d/djecmpo_r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eg80qenbc"/><path class="djecmpo_r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:speaker-on-duo-solid"} {...others} />);
}

export default Component;
