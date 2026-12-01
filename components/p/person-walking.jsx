import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z-5c0ibmy.css';
import '../../css/i/iht414kmr.css';
import '../../css/w/wtf9tgj-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z-5c0ibmy"/><path class="iht414kmr"/><circle class="wtf9tgj-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-walking"} {...others} />);
}

export default Component;
