import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/skrh55bab.css';
import '../../css/w/wwll47b6k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="skrh55bab"/><path class="wwll47b6k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:snowflake-duo-stroke"} {...others} />);
}

export default Component;
