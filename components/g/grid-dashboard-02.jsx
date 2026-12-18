import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u0okv1bph.css';
import '../../css/i/iow8fkbta.css';
import '../../css/i/it0ia9ref.css';
import '../../css/n/njsq2ygkf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u0okv1bph"/><path class="iow8fkbta"/><path class="it0ia9ref"/><path class="njsq2ygkf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-02"} {...others} />);
}

export default Component;
