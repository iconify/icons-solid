import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pq9e7xbdf.css';
import '../../css/p/plr40ubsn.css';
import '../../css/l/l005-rw7v.css';
import '../../css/d/d-e424q9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pq9e7xbdf"/><circle class="plr40ubsn"/><circle class="l005-rw7v"/><circle class="d-e424q9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-cycling"} {...others} />);
}

export default Component;
