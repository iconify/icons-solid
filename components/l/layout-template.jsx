import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kec1r46yd.css';
import '../../css/n/n3bfq2lsn.css';
import '../../css/k/ka4r9abbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kec1r46yd"/><path class="n3bfq2lsn"/><path class="ka4r9abbl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-template"} {...others} />);
}

export default Component;
