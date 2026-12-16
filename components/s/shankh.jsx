import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/odl6l4jby.css';
import '../../css/u/usqemoblp.css';
import '../../css/s/spl7-x-pm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="odl6l4jby wm-k"/><path class="usqemoblp wm-a"/><path class="spl7-x-pm wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:shankh"} {...others} />);
}

export default Component;
