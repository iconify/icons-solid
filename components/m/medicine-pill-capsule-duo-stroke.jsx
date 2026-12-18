import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n4ylghbpm.css';
import '../../css/n/npqzqub_t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n4ylghbpm"/><path class="npqzqub_t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medicine-pill-capsule-duo-stroke"} {...others} />);
}

export default Component;
