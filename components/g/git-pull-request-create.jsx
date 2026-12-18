import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xmrm89bmm.css';
import '../../css/k/kseedsohe.css';
import '../../css/y/yoaru1vnr.css';
import '../../css/m/m01dq3bch.css';
import '../../css/y/yvs4kvb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xmrm89bmm"/><path class="kseedsohe"/><path class="yoaru1vnr"/><path class="m01dq3bch"/><path class="yvs4kvb7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-pull-request-create"} {...others} />);
}

export default Component;
