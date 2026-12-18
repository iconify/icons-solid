import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p41odhq9a.css';
import '../../css/k/k9gaz4bdt.css';
import '../../css/m/mwk8omq_m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p41odhq9a"/><path class="k9gaz4bdt"/><path class="mwk8omq_m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-left"} {...others} />);
}

export default Component;
