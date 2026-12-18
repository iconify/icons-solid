import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ivennrvcw.css';
import '../../css/o/o7ig-sb-i.css';
import '../../css/q/qrzdv7bou.css';
import '../../css/b/biedwo0sk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ivennrvcw"/><path class="o7ig-sb-i"/><path class="qrzdv7bou"/><path class="biedwo0sk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bird"} {...others} />);
}

export default Component;
