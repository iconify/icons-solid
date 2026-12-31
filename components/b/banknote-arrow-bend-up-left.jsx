import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ydavgn4xm.css';
import '../../css/g/g11ht6vhu.css';
import '../../css/x/xj4-9196t.css';
import '../../css/h/h_tsn8bxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ydavgn4xm"/><path class="g11ht6vhu"/><path class="xj4-9196t"/><circle class="h_tsn8bxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:banknote-arrow-bend-up-left"} {...others} />);
}

export default Component;
