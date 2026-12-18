import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skir-rbsn.css';
import '../../css/g/ggy4-9bos.css';
import '../../css/n/nu1rhjbje.css';
import '../../css/x/xlnazebuq.css';
import '../../css/d/dx_fs1b3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="skir-rbsn"/><line x1="3" x2="9.5" y1="16.5" y2="16.5"/><circle class="ggy4-9bos"/><circle class="nu1rhjbje"/><circle class="xlnazebuq"/><circle class="dx_fs1b3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blizzard"} {...others} />);
}

export default Component;
