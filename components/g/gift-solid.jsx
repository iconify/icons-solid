import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aib362b3g.css';
import '../../css/t/twijcfbbu.css';
import '../../css/q/q7w01z_om.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aib362b3g"/><path class="twijcfbbu"/><path class="q7w01z_om"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:gift-solid"} {...others} />);
}

export default Component;
