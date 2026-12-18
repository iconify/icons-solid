import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p2hk753ks.css';
import '../../css/j/jkqxz-cxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p2hk753ks"/><path class="jkqxz-cxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:database-contrast"} {...others} />);
}

export default Component;
