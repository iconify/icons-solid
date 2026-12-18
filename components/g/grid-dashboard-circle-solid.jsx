import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g525dbc4d.css';
import '../../css/e/edxnb2met.css';
import '../../css/u/ua10nn2pp.css';
import '../../css/e/e32xfxbzm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g525dbc4d"/><path class="edxnb2met"/><path class="ua10nn2pp"/><path class="e32xfxbzm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-circle-solid"} {...others} />);
}

export default Component;
