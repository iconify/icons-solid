import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oae8gbbyv.css';
import '../../css/g/gqm-7lkpv.css';
import '../../css/b/bkeesv7pq.css';
import '../../css/h/h7ba-bb4d.css';
import '../../css/g/gqrvgzb2v.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="oae8gbbyv"/><path class="gqm-7lkpv"/><path class="bkeesv7pq"/><path class="h7ba-bb4d"/><path class="gqrvgzb2v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:oscova-agents-dark"} {...others} />);
}

export default Component;
