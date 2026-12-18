import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/npzmuzeuy.css';
import '../../css/x/xgzol_oxo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="npzmuzeuy"/><path class="xgzol_oxo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lightning-thunder-electric-on-contrast"} {...others} />);
}

export default Component;
