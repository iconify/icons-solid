import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3zjqacak.css';
import '../../css/g/gezclkfri.css';
import '../../css/o/o-f6flb3q.css';
import '../../css/t/t61vz8bhg.css';
import '../../css/u/uker-0bgq.css';
import '../../css/m/mhdk0qb7n.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="z3zjqacak"/><path class="gezclkfri"/><path class="o-f6flb3q"/><path class="t61vz8bhg"/><circle class="uker-0bgq"/><path class="mhdk0qb7n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:trivy"} {...others} />);
}

export default Component;
